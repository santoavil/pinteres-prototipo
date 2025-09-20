import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Button, FlatList, TouchableOpacity } from 'react-native';

export default function App() {
  // Estado para la lista de elementos (la parte de "Read")
  const [data, setData] = useState([]);
  
  // Estado para el texto del input al crear un nuevo elemento
  const [inputText, setInputText] = useState('');
  
  // Estado para el ID del elemento que estamos editando (la parte de "Update")
  const [editingId, setEditingId] = useState(null);

  // Funciones para la lógica CRUD

  // Función para CREAR un nuevo elemento
  const handleCreate = () => {
    if (inputText.trim() === '') {
      alert('Por favor, ingresa un valor.');
      return;
    }
    const newId = Date.now().toString(); // ID único
    setData([...data, { id: newId, text: inputText }]);
    setInputText('');
  };

  // Función para BORRAR un elemento
  const handleDelete = (id) => {
    const updatedData = data.filter(item => item.id !== id);
    setData(updatedData);
  };

  // Función para empezar a ACTUALIZAR un elemento
  const startUpdate = (item) => {
    setInputText(item.text);
    setEditingId(item.id);
  };

  // Función para finalizar la ACTUALIZACIÓN
  const handleUpdate = () => {
    const updatedData = data.map(item =>
      item.id === editingId ? { ...item, text: inputText } : item
    );
    setData(updatedData);
    setInputText('');
    setEditingId(null);
  };

  // Renderiza cada elemento de la lista
  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemText}>{item.text}</Text>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={() => startUpdate(item)}
        >
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={() => handleDelete(item.id)}
        >
          <Text style={styles.buttonText}>Borrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CRUD Básico</Text>

      {/* Input para Crear/Actualizar */}
      <TextInput
        style={styles.input}
        placeholder={editingId ? "Editar elemento..." : "Agregar nuevo elemento..."}
        value={inputText}
        onChangeText={setInputText}
      />
      
      {/* Botón para Crear o Actualizar */}
      <View style={styles.actionButton}>
        {editingId ? (
          <Button title="Actualizar" onPress={handleUpdate} color="#007bff" />
        ) : (
          <Button title="Agregar" onPress={handleCreate} color="#28a745" />
        )}
      </View>

      {/* Lista de elementos (la parte de "Read") */}
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        style={styles.list}
      />
    </View>
  );
}

// Estilos para los componentes
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  actionButton: {
    marginBottom: 20,
  },
  list: {
    flex: 1,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
    borderRadius: 5,
    marginBottom: 10,
  },
  itemText: {
    fontSize: 16,
    flex: 1,
  },
  buttonsContainer: {
    flexDirection: 'row',
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    marginLeft: 10,
  },
  editButton: {
    backgroundColor: '#ffc107',
  },
  deleteButton: {
    backgroundColor: '#dc3545',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});