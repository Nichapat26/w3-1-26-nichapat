import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import {useRouter} from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {
    const router = useRouter()
    const [side, setSide] = useState(0)
    const [area, setArea] = useState(0)

function CalArea(){
    var result = side * side
    setArea(result)
}

    return (
      <SafeAreaView style = {{gap: 10, padding: 15, flex:1, justifyContent : "center", backgroundColor : "#8470FF"}}>
            <View style={{backgroundColor : "white", gap: 10, height: '30%', padding: 11, borderRadius: 12}}>
            <Text style= {{textAlign: "center", fontSize: 20}}>คำนวณพื้นที่เหลี่ยมจัตุรัส</Text>
            <Text style= {{textAlign: "center", fontSize: 17}}>ขนาดของด้าน : {side}, พื้นที่สี่เหลี้ยมจตุรัส : {area}</Text>
            <TextInput
                style={{borderWidth : 1}} 
                placeholder='กรอกขนาดของด้าน'
                value={side.toString()}
                onChangeText={(e) => setSide(Number(e))}
                />
            <Button title='คำนวณ' onPress={() => CalArea()} color={"pink"}/>
            <Button title='กลับมาหน้าหลัก' onPress={() => router.navigate("/")} color={"purple"}/>
    </View>
    </SafeAreaView>
  )
}