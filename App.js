import React,{useEffect,useState} from 'react';
import {ActivityIndicator,View,StatusBar} from 'react-native';
import {Provider} from 'react-redux';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {store,restoreProgress} from './redux/store';
import AppNavigator from './navigation/AppNavigator';
export default function App(){const [ready,setReady]=useState(false);useEffect(()=>{let active=true;let unsubscribe;restoreProgress().then(fn=>{if(active){unsubscribe=fn;setReady(true);}else fn();});return()=>{active=false;unsubscribe?.();};},[]);return <Provider store={store}><SafeAreaProvider><StatusBar barStyle="dark-content"/>{ready?<AppNavigator/>:<View style={{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'#FAFAF7'}}><ActivityIndicator size="large" color="#203C94"/></View>}</SafeAreaProvider></Provider>}
