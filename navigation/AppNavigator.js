import React from 'react';
import {Text} from 'react-native';
import {NavigationContainer,DefaultTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Svg,{Path,Circle,Rect} from 'react-native-svg';
import {C} from '../components/ui';
import Welcome from '../screens/Welcome';
import Home from '../screens/Home';
import Vocabulary from '../screens/Vocabulary';
import WordDetails from '../screens/WordDetails';
import Quiz from '../screens/Quiz';
import Dictionary from '../screens/Dictionary';
import Profile from '../screens/Profile';
const Stack=createNativeStackNavigator();const Tab=createBottomTabNavigator();
function TabIcon({name,color}){const paths={Home:'M3 11 L12 3 L21 11 V21 H15 V14 H9 V21 H3 Z',Words:'M3 4 H10 L12 7 L14 4 H21 V20 H14 L12 22 L10 20 H3 Z',Quiz:'M5 3 H19 V21 H5 Z M8 12 L11 15 L16 8',Dictionary:'M16 16 L22 22',Profile:'M3 22 Q3 14 12 14 Q21 14 21 22'};return <Svg width={23} height={23} viewBox="0 0 24 24"><Path d={paths[name]} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>{name==='Dictionary'&&<Circle cx="10" cy="10" r="7" stroke={color} strokeWidth="1.8" fill="none"/>}{name==='Profile'&&<Circle cx="12" cy="7" r="4" stroke={color} strokeWidth="1.8" fill="none"/>}</Svg>}
function MainTabs(){return <Tab.Navigator screenOptions={({route})=>({headerShown:false,tabBarActiveTintColor:C.blue,tabBarInactiveTintColor:C.muted,tabBarStyle:{backgroundColor:'white',borderTopColor:'#E5E5E5',paddingTop:7},tabBarLabelStyle:{fontSize:10,fontWeight:'700'},tabBarIcon:({color})=><TabIcon name={route.name} color={color}/>})}><Tab.Screen name="Home" component={Home}/><Tab.Screen name="Words" component={Vocabulary}/><Tab.Screen name="Quiz" component={Quiz}/><Tab.Screen name="Dictionary" component={Dictionary}/><Tab.Screen name="Profile" component={Profile}/></Tab.Navigator>}
export default function AppNavigator(){return <NavigationContainer theme={{...DefaultTheme,colors:{...DefaultTheme.colors,background:C.bg,primary:C.blue}}}><Stack.Navigator screenOptions={{headerTintColor:C.blue,headerStyle:{backgroundColor:C.bg},headerShadowVisible:false}}><Stack.Screen name="Welcome" component={Welcome} options={{headerShown:false}}/><Stack.Screen name="Main" component={MainTabs} options={{headerShown:false}}/><Stack.Screen name="WordDetails" component={WordDetails} options={{title:'Flashcard'}}/></Stack.Navigator></NavigationContainer>}
