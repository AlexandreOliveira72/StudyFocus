import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar
} from 'react-native';

export default function App() {

  const [tarefa, setTarefa] = useState('');
  const [lista, setLista] = useState([]);

  const tarefasConcluidas = lista.filter(
    item => item.concluida
  ).length;

  function adicionarTarefa() {

    if (tarefa.trim() === '') {
      return;
    }

    const novaTarefa = {
      id: Math.random().toString(),
      nome: tarefa,
      concluida: false
    };

    setLista([...lista, novaTarefa]);

    setTarefa('');
  }

  function concluirTarefa(id) {

    const novaLista = lista.map(item => {

      if (item.id === id) {

        return {
          ...item,
          concluida: !item.concluida
        };
      }

      return item;
    });

    setLista(novaLista);
  }

  function removerTarefa(id) {

    const novaLista = lista.filter(
      item => item.id !== id
    );

    setLista(novaLista);
  }

  return (

    <View style={styles.container}>

      <StatusBar barStyle="light-content" />

      <Text style={styles.titulo}>
        StudyFocus 📚
      </Text>

      <Text style={styles.subtitulo}>
        Organize seus estudos de forma simples
      </Text>

      <View style={styles.cardInfo}>

        <Text style={styles.infoTexto}>
          Total de tarefas: {lista.length}
        </Text>

        <Text style={styles.infoTextoVerde}>
          Concluídas: {tarefasConcluidas}
        </Text>

      </View>

      <TextInput
        style={styles.input}
        placeholder="Digite uma tarefa..."
        placeholderTextColor="#777"
        value={tarefa}
        onChangeText={setTarefa}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={adicionarTarefa}
      >

        <Text style={styles.textoBotao}>
          Adicionar tarefa
        </Text>

      </TouchableOpacity>

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}

        ListEmptyComponent={
          <Text style={styles.listaVazia}>
            Nenhuma tarefa adicionada 😴
          </Text>
        }

        renderItem={({ item }) => (

          <View style={styles.item}>

            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() => concluirTarefa(item.id)}
            >

              <Text
                style={[
                  styles.textoItem,
                  item.concluida && styles.concluida
                ]}
              >
                {item.nome}
              </Text>

            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoRemover}
              onPress={() => removerTarefa(item.id)}
            >

              <Text style={styles.remover}>
                X
              </Text>

            </TouchableOpacity>

          </View>

        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingHorizontal: 25,
    paddingTop: 70
  },

  titulo: {
    color: '#39ff14',
    fontSize: 38,
    fontWeight: 'bold'
  },

  subtitulo: {
    color: '#999',
    fontSize: 16,
    marginBottom: 25
  },

  cardInfo: {
    backgroundColor: '#1e1e1e',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2c2c2c'
  },

  infoTexto: {
    color: '#fff',
    fontSize: 15,
    marginBottom: 5
  },

  infoTextoVerde: {
    color: '#39ff14',
    fontSize: 15,
    fontWeight: 'bold'
  },

  input: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#2a2a2a'
  },

  botao: {
    backgroundColor: '#39ff14',
    padding: 16,
    borderRadius: 12,
    marginTop: 12,
    marginBottom: 20
  },

  textoBotao: {
    textAlign: 'center',
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16
  },

  item: {
    backgroundColor: '#1e1e1e',
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a2a2a'
  },

  textoItem: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '500'
  },

  concluida: {
    textDecorationLine: 'line-through',
    color: '#666'
  },

  botaoRemover: {
    marginLeft: 15
  },

  remover: {
    color: '#ff4d4d',
    fontSize: 18,
    fontWeight: 'bold'
  },

  listaVazia: {
    color: '#777',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16
  }

});