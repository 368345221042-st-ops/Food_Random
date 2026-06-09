import React, { createContext, useState, useEffect, useRef } from 'react';
import { Animated, SafeAreaView, StatusBar, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { NavigationContainer } from '@react-navigation/native';
import TabNavigator from './Navigations/TabNavigator';

export const FoodContext = createContext();

const INITIAL_FOOD_DATA = [
  // == 1. หมวดอาหารตามสั่ง (10 เมนู) ==
  { id: '1', name: '🍳 ข้าวผัดกะเพราไข่ดาว', calories: 650, avgPrice: 60, type: 'อาหารตามสั่ง' },
  { id: '2', name: '🐔 ข้าวมันไก่ต้มโกอ่าง', calories: 600, avgPrice: 55, type: 'อาหารตามสั่ง' },
  { id: '3', name: '🐷 ข้าวหมูกรอบอัศวิน', calories: 750, avgPrice: 65, type: 'อาหารตามสั่ง' },
  { id: '4', name: '🍛 ข้าวผัดหมูใส่ไข่', calories: 620, avgPrice: 50, type: 'อาหารตามสั่ง' },
  { id: '5', name: '🧄 ข้าวกุ้งทอดกระเทียม', calories: 580, avgPrice: 65, type: 'อาหารตามสั่ง' },
  { id: '6', name: '🍳 ข้าวไข่เจียวหมูสับ', calories: 540, avgPrice: 40, type: 'อาหารตามสั่ง' },
  { id: '7', name: '🥘 ข้าวพะแนงหมูเด้ง', calories: 690, avgPrice: 60, type: 'อาหารตามสั่ง' },
  { id: '8', name: '🍛 ข้าวหน้าเนื้อสไลด์ไข่ดอง', calories: 710, avgPrice: 89, type: 'อาหารตามสั่ง' },
  { id: '9', name: '🐷 ข้าวหมูแดงซีอิ๊วฮ่องกง', calories: 640, avgPrice: 60, type: 'อาหารตามสั่ง' },
  { id: '10', name: '🍛 ข้าวคลุกกะปิชาววัง', calories: 590, avgPrice: 65, type: 'อาหารตามสั่ง' },

  // == 2. หมวดเมนูเส้น (7 เมนู) ==
  { id: '11', name: '🍜 ก๋วยเตี๋ยวเรือน้ำตกหมู', calories: 450, avgPrice: 50, type: 'เมนูเส้น' },
  { id: '12', name: '🍝 ผัดไทยกุ้งสดห่อไข่', calories: 680, avgPrice: 80, type: 'เมนูเส้น' },
  { id: '13', name: '🍜 บะหมี่เกี๊ยวหมูแดง', calories: 420, avgPrice: 55, type: 'เมนูเส้น' },
  { id: '14', name: '🍝 ราดหน้าหมูหมักเส้นใหญ่', calories: 520, avgPrice: 50, type: 'เมนูเส้น' },
  { id: '15', name: '🍝 ผัดซีอิ๊วหมูนุ่ม', calories: 670, avgPrice: 55, type: 'เมนูเส้น' },
  { id: '16', name: '🍜 ข้าวซอยไก่เหนือแท้', calories: 720, avgPrice: 70, type: 'เมนูเส้น' },
  { id: '17', name: '🍝 สปาเก็ตตี้คาโบนาร่า', calories: 790, avgPrice: 120, type: 'เมนูเส้น' },

  // == 3. หมวดอาหารอีสาน (5 เมนู) ==
  { id: '18', name: '🥗 ส้มตำไทยไข่เค็ม', calories: 250, avgPrice: 50, type: 'อาหารอีสาน' },
  { id: '19', name: '🐷 ลาบหมูคั่วสมุนไพร', calories: 340, avgPrice: 65, type: 'อาหารอีสาน' },
  { id: '20', name: '🥩 น้ำตกเนื้อริบอายย่าง', calories: 410, avgPrice: 95, type: 'อาหารอีสาน' },
  { id: '21', name: '🐔 ไก่ย่างเขาสวนกวาง', calories: 480, avgPrice: 80, type: 'อาหารอีสาน' },
  { id: '22', name: '🥣 ต้มแซ่บกระดูกอ่อนหมู', calories: 310, avgPrice: 80, type: 'อาหารอีสาน' },

  // == 4. หมวดอาหารอินเตอร์ (5 เมนู) ==
  { id: '23', name: '🍕 พิซซ่าเปเปอโรนีหนานุ่ม', calories: 880, avgPrice: 159, type: 'อาหารอินเตอร์' },
  { id: '24', name: '🍔 เบอร์เกอร์เนื้อทริปเปิ้ลชีส', calories: 750, avgPrice: 139, type: 'อาหารอินเตอร์' },
  { id: '25', name: '🍣 ซูชิเซ็ตรวมพรีเมียม', calories: 460, avgPrice: 180, type: 'อาหารอินเตอร์' },
  { id: '26', name: '🍜 ราเมนทงคตสึหมูชาชู', calories: 650, avgPrice: 149, type: 'อาหารอินเตอร์' },
  { id: '27', name: '🥩 สเต๊กพอร์คช็อปซอสพริกไทยดำ', calories: 690, avgPrice: 169, type: 'อาหารอินเตอร์' },

  // == 5. หมวดของหวานและเครื่องดื่ม (5 เมนู) ==
  { id: '28', name: '🥭 ข้าวเหนียวมะม่วงยายมี', calories: 450, avgPrice: 80, type: 'ของหวานและเครื่องดื่ม' },
  { id: '29', name: '🍧 บิงซูซอสสตรอว์เบอร์รี่', calories: 380, avgPrice: 120, type: 'ของหวานและเครื่องดื่ม' },
  { id: '30', name: '🍵 ชานมไข่มุกหวานร้อย', calories: 360, avgPrice: 45, type: 'ของหวานและเครื่องดื่ม' },
  { id: '31', name: '☕ กาแฟแฟลตไวท์นมอัลมอนด์', calories: 180, avgPrice: 55, type: 'ของหวานและเครื่องดื่ม' },
  { id: '32', name: '🍰 นิวยอร์กชีสเค้กโบราณ', calories: 420, avgPrice: 85, type: 'ของหวานและเครื่องดื่ม' }
];

export default function App() {
  const [menuList, setMenuList] = useState(INITIAL_FOOD_DATA);
  const [cartItems, setCartItems] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]); 
  
  const [selectedFood, setSelectedFood] = useState(INITIAL_FOOD_DATA[0]);
  const [isSpinning, setIsSpinning] = useState(false);
  const scaleValue = useRef(new Animated.Value(1)).current;

  // โหลดข้อมูลตอนเปิดแอปครั้งแรก
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      // 1. โหลดประวัติบิลเก่า
      const savedHistory = await AsyncStorage.getItem('@food_app_history');
      if (savedHistory !== null) {
        setOrderHistory(JSON.parse(savedHistory));
      }

      // 💾 2. โหลดรายการเมนูอาหารที่เคยเซฟไว้ (ถ้าไม่มีให้ใช้ INITIAL_FOOD_DATA)
      const savedMenuList = await AsyncStorage.getItem('@food_app_menu_list');
      if (savedMenuList !== null) {
        const parsedMenu = JSON.parse(savedMenuList);
        setMenuList(parsedMenu);
        // ตั้งค่าตัวเลือกเริ่มต้นจากเมนูแรกของรายการที่โหลดได้
        if (parsedMenu.length > 0) {
          setSelectedFood(parsedMenu[0]);
        }
      }
    } catch (e) {
      console.log('Error loading data:', e);
    }
  };

  // 💾 ฟังก์ชันสำหรับเซฟรายการเมนูอาหารลงฐานข้อมูลเครื่องเมื่อมีการเพิ่ม/ลบ
  const saveMenuListToDevice = async (newMenuList) => {
    try {
      await AsyncStorage.setItem('@food_app_menu_list', JSON.stringify(newMenuList));
    } catch (e) {
      console.log('Error saving menu list:', e);
    }
  };

  // 🔄 ฟังก์ชัน Wrapper สำหรับอัปเดตเมนูและเซฟอัตโนมัติ (ส่งต่อไปให้ ManageScreen ใช้งาน)
  const updateMenuListAndSave = (updatedList) => {
    setMenuList(updatedList);
    saveMenuListToDevice(updatedList);
  };

  const saveHistoryToDevice = async (historyData) => {
    try {
      await AsyncStorage.setItem('@food_app_history', JSON.stringify(historyData));
    } catch (e) {
      console.log(e);
    }
  };

  const addToCart = (food) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find(item => item.id === food.id);
      if (existing) {
        return prevItems.map(item =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...food, quantity: 1 }];
    });
  };

  const confirmOrder = () => {
    if (cartItems.length === 0) return;
    const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cartItems.reduce((sum, item) => sum + (item.avgPrice * item.quantity), 0);
    const totalCal = cartItems.reduce((sum, item) => sum + (item.calories * item.quantity), 0);

    const now = new Date();
    const timeString = now.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) + ' น.';

    const newOrder = {
      orderId: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      date: timeString,
      items: [...cartItems],
      totalQty,
      totalPrice,
      totalCal
    };

    const updatedHistory = [newOrder, ...orderHistory];
    setOrderHistory(updatedHistory);
    saveHistoryToDevice(updatedHistory);
    setCartItems([]);
    Alert.alert('🛒 ชำระเงินสำเร็จ', 'บันทึกบิลนี้ลงในประวัติเรียบร้อยแล้วครับ!');
  };

  const clearAllHistory = async () => {
    setOrderHistory([]);
    try {
      await AsyncStorage.removeItem('@food_app_history');
    } catch(e) {
      console.log(e);
    }
  };

  const startRandomizer = () => {
    if (isSpinning || menuList.length === 0) return;
    setIsSpinning(true);
    let counter = 0;

    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * menuList.length);
      setSelectedFood(menuList[randomIndex]);
      counter++;

      if (counter > 12) {
        clearInterval(interval);
        setIsSpinning(false);
        
        Animated.sequence([
          Animated.timing(scaleValue, { toValue: 1.15, duration: 150, useNativeDriver: true }),
          Animated.timing(scaleValue, { toValue: 1, duration: 150, useNativeDriver: true })
        ]).start();
      }
    }, 80);
  };

  return (
    <FoodContext.Provider value={{
      menuList, setMenuList: updateMenuListAndSave, // 👈 เปลี่ยนมาใช้ฟังก์ชันเซฟลงเครื่องอัตโนมัติ
      selectedFood, setSelectedFood, 
      isSpinning, setIsSpinning,      
      startRandomizer, scaleValue,
      cartItems, setCartItems, addToCart, 
      orderHistory, setOrderHistory, confirmOrder, clearAllHistory
    }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FAFAFB' }}>
        <StatusBar barStyle="dark-content" />
        <NavigationContainer>
          <TabNavigator />
        </NavigationContainer>
      </SafeAreaView>
    </FoodContext.Provider>
  );
}