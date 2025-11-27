import React, { useState, useRef } from 'react'
import DateTimePicker from '@react-native-community/datetimepicker'
import * as ImagePicker from 'expo-image-picker'
import { LinearGradient } from 'expo-linear-gradient'
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Platform,
  FlatList,
  Pressable,
  Image,
  Animated,
  Dimensions
} from 'react-native';

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);
const { width : SCREEN_WIDTH } = Dimensions.get('window');
// const screenWidth = Dimensions.get('window').width
// <View style = {{ width : screenWidth }}

const App = () => {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState([]);
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [photo, setPhoto] = useState(null);

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  };
  const addTodo = () => {
    if(!text.trim()) return;

    const newTodo = {
      id : Date.now().toString(),
      title : text.trim(),
      date : formatDate(date),
      photos : photo
    };
    setTodos([newTodo, ...todos]);
    setText('');
    setPhoto(null);
  };

  const removeTodo = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
  };

  const getPhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync()
    if( status !== 'granted'){
      alert("카메라 권한을 설정해주세요");
      return;
    };

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing : true,
      quality : 0.8,
    });

    if(result.canceled) return;

    const uri = result.assets[0].uri;
    setPhoto(uri);
  };
  // 갤러리에서 사진 선택
  const getGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if( status !== 'granted'){
      alert("갤러리 권한을 설정해주세요");
      return;
    };

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing : true,
      quality : 0.8,
    });

    if (result.canceled) return;

    const uri = result.assets[0].uri
    setPhoto(uri)
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      <View style={styles.inputR}>
        <TextInput style={styles.in}
          placeholder='할일 입력'
          value={text}
          onChangeText={setText}
        />
        <View>
          <Pressable onPress={getPhoto} style={styles.photoBtn}>
            <Text>사진찍기</Text>
          </Pressable>
          <Pressable onPress={getGallery} style={styles.galBtn}>
            <Text>갤러리</Text>
          </Pressable>
        </View>
        <View style={styles.imageBox}>
          {
            photo && (
              <Image source={{ uri : photo }} style={styles.photoImage}></Image>
            )
          }
        </View>
        <Pressable style={styles.addBtn} onPress={addTodo}>
          <Text>추가</Text>
        </Pressable>
      </View>
      <Pressable onPress={() => setShowPicker(true)}>
        <Text>{formatDate(date)}</Text>
      </Pressable>

      { 
        showPicker && (
          <DateTimePicker
            value={date}
            onChange={(e, selected) => {
              setShowPicker(false);
              if(selected) setDate(selected);
            }}
          />
        )
      }

      <FlatList
        style={styles.fList}
        data={todos}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text>할일이 없어요</Text>
        }
        renderItem={({item, index}) => (
          <Pressable onLongPress={() => removeTodo(item.id)}>
            <View style={{flexDirection : 'row', alignItems : 'center', marginBottom : 30}}>
              <View style={styles.imageBox}>
                <Image source={{uri : item.photos}} style={styles.photoImage}></Image>
              </View>
              <View style={{height : '100%', marginRight : 10}}>
                <Text style={{marginBottom : 10}}>{index + 1}번</Text>
                <Text>할일 : {item.title}</Text>
                <Text>{formatDate(date)}</Text>
              </View>
              <Text style={{width : 80, textAlign : 'center', padding : 5, backgroundColor : 'rgba(255, 0, 0, 0.7)', color : 'white', borderRadius : 5}}>길게 눌러서 삭제</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFBEA',   // 밝은 옐로우 톤 배경
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#A66B00',  // 포인트 브라운
    marginBottom: 30,
  },
  inputR: {
    flexDirection: 'row',
    marginBottom: 25,
    alignItems: 'center',
  },
  in: {
    width: 110,
    height: 60,
    borderWidth: 1,
    borderColor: '#E8C75A',
    backgroundColor: '#FFF7D1',
    padding: 12,
    borderRadius: 10,
    marginRight: 10,
    color: '#5C3D00',
  },
  addBtn: {
    width: 55,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFD84E',
    borderRadius: 12,
    shadowColor: '#A67C00',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
  },
  addText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#7A4E00',
  },
  fList: {
    padding: 12,
    width: 320,
    height: 230,
    marginTop: 20,
    backgroundColor: '#FFF9D6',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F2D27A',
  },
  photoImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  imageBox: {
    width: 90,
    height: 90,
    borderWidth: 1,
    borderColor: '#E8C75A',
    backgroundColor: '#FFF7CF',
    borderRadius: 10,
    marginLeft: 10,
    marginRight: 10,
    overflow: 'hidden',
  },
  galBtn: {
    borderWidth: 1,
    borderColor: '#F2D27A',
    backgroundColor: '#FFEFA3',
    padding: 6,
    borderRadius: 6,
    marginTop: 35,
  },
  photoBtn: {
    borderWidth: 1,
    borderColor: '#F2D27A',
    backgroundColor: '#FFED9A',
    padding: 6,
    borderRadius: 6,
  },
});
export default App;