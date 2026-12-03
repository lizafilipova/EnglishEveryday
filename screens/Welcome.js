import React from 'react';
import {View,Text,StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Button,Mascot,C} from '../components/ui';
export default function Welcome({navigation}){return <SafeAreaView style={styles.root}><Text style={styles.brand}>ENGLISH EVERYDAY / 01</Text><Text style={styles.title}>MAKE ENGLISH YOUR DAILY HABIT!</Text><View style={styles.sticker}><Text style={{fontWeight:'900',fontSize:18,color:C.blue}}>Let's start!</Text></View><View style={styles.hero}><Mascot size={240}/></View><Text style={styles.subtitle}>Little steps. Big words.</Text><Button title="Get started →" color={C.lime} onPress={()=>navigation.replace('Main')}/></SafeAreaView>}
const styles=StyleSheet.create({root:{flex:1,backgroundColor:C.blue,padding:24,justifyContent:'space-between',gap:8},brand:{fontSize:12,color:C.lime,letterSpacing:2,fontWeight:'800'},title:{color:C.lime,fontSize:39,fontWeight:'900',lineHeight:45,letterSpacing:-1},sticker:{backgroundColor:'#B6F1DD',borderRadius:50,padding:13,alignSelf:'flex-start',transform:[{rotate:'-8deg'}]},hero:{alignItems:'center',flexShrink:1},subtitle:{color:'white',fontSize:17}});
