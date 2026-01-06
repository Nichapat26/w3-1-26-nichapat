import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {
  const router = useRouter()
  const [mass, setMass] = useState(0);
  const [density, setDensity] = useState(0);
  const [volume, setVolume] = useState(0);

  function calculateVolume() {

    var result = mass / density;
    setVolume(result)
  }

  return (
    <SafeAreaView style={{  gap: 10, padding: 15, flex: 1, justifyContent: "center", backgroundColor: "salmon" }}>
      <View style={{ backgroundColor: "white", gap: 10, height: '40%', padding: 11, borderRadius: 12 }}>
        <Text style={{ textAlign: "center", fontSize: 20 }}>คำนวณปริมาตรจากมวลและความหนาแน่น</Text>
        <Text style={{ textAlign: "center", fontSize: 15 }}>เเสดงข้อมูลมวล : {mass}, ความหนาแน่น และปริมาตร  : {volume} </Text>
        <TextInput

          style={{ borderWidth: 1 }}
          placeholder='กรอกมวล'
          value={mass.toString()}
          onChangeText={(m) => setMass(Number(m))}
        />
        <TextInput
          style={{ borderWidth: 1 }}
          placeholder='กรอกความหนาเเน่น'
          value={density.toString()}
          onChangeText={(d) => setDensity(Number(d))}
        />

        <Button title='คำนวณ' onPress={() => calculateVolume()} color={"pink"} />
        <Button title='กลับมาหน้าหลัก' onPress={() => router.navigate("/")} color={"purple"} />
      </View>
    </SafeAreaView>
  )

}