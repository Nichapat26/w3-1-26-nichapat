import { View, Text, Button} from 'react-native'
import React from 'react'
import { router, useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
export default function App() {
  
    const router = useRouter()
    return (
    <SafeAreaView style  = {{gap : 5, flex:1, justifyContent:"center", backgroundColor:"#FFF5EE"}}>
      <View style = {{gap:10,padding:20, backgroundColor:"white", borderRadius:30 }}>
      <Text style={{textAlign: "center", fontSize: 40}}>index</Text>
        <Button title='หน้าคำนวณพื้นที่สี่เหลี่ยมจัตุรัส' onPress={() => router.navigate("/Cal")}/>
        <Button title='คำนวณปริมาตรจากมวลและความหนาแน่น' onPress={() => router.navigate("/Cal2")}/>
    
      </View>
      </SafeAreaView>
  )
}