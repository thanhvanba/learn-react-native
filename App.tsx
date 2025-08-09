import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, Button, FlatList, Keyboard, Pressable, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from 'react-native';

interface ITodo {
  id: number;
  name: string;
}

export default function App() {

  const [todo, setTodo] = useState<string>('');
  const [listTodo, setListTodo] = useState<ITodo[]>([]);

  function randomRange(min: number, max: number) {
    return ~~(Math.random() * (max - min + 1)) + min
  }

  const handleAddTodo = () => {
    if (todo.trim() === '') {
      Alert.alert('Lỗi input', 'Input không được để trống',
        [
          { text: 'Đồng ý', onPress: () => console.log('OK Pressed') }
        ]
      );
      return;
    }
    setListTodo([...listTodo, { id: randomRange(1, 1000), name: todo }])
    setTodo('');
  }

  const handleRemoveTodo = (id: number) => {
    setListTodo(listTodo.filter(item => item.id !== id));
  }

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <View style={styles.container}>
        <Text style={styles.header}>Todo App</Text>

        <View style={styles.body}>
          <View>
            <TextInput
              value={todo}
              style={styles.input}
              onChangeText={(value) => setTodo(value)}
            />
            <Button title='Add Todo' onPress={handleAddTodo} />
          </View>

          <FlatList
            data={listTodo}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => {
              return (
                <Pressable style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })} onPress={() => handleRemoveTodo(item.id)}>
                  <Text style={styles.todoItem}>{item.name}</Text>
                </Pressable>
              )
            }
            }
          />
        </View>
      </View >
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
  },

  header: {
    paddingHorizontal: 20,
    backgroundColor: 'orange',
    textAlign: 'center',
    fontSize: 30,
  },

  input: {
    height: 30,
    borderColor: 'gray',
    borderBottomWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
  },

  todoItem: {
    padding: 20,
    borderBottomWidth: 1,
    borderColor: 'lightgray',
  },

  body: {
    padding: 20,
  }
});
