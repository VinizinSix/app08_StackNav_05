import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Picker from '../Componentes/Picker';

const filmes = [
    { id: '1', nome: 'Toy Story', categoria: 'animaçao' },
    { id: '2', nome: 'Vingadores', categoria: 'açao' },
    { id: '3', nome: 'Divertida Mente', categoria: 'animaçao' },
    { id: '4', nome: 'Homem-Aranha', categoria: 'açao' },
    { id: '5', nome: 'Minha Mae e uma Peça', categoria: 'comedia' },
];

const categorias = [
    { label: 'Todos', value: 'todos' },
    { label: 'Ação', value: 'açao' },
    { label: 'Animação', value: 'animaçao' },
    { label: 'Comédia', value: 'comedia' },
];

function Tela01() {
    const nav = useNavigation();
    const [categoria, setCategoria] = useState('todos');

    const filmesFiltrados = filmes.filter((filme) => {
        return categoria === 'todos' || filme.categoria === categoria;
    });

    return (
        <View style={estilos.container}>
            <Text style={estilos.titulo}>Lista de Filmes</Text>

            <Picker
                label="Escolha uma categoria"
                selectedValue={categoria}
                onValueChange={setCategoria}
                options={categorias}
            />

            <FlatList
                data={filmesFiltrados}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={estilos.item}>
                        <Text style={estilos.nome}>{item.nome}</Text>
                        <Text style={estilos.categoria}>{item.categoria}</Text>
                    </View>
                )}
            />

            <View style={estilos.botoes}>
                <Button title="VOLTAR" onPress={() => nav.goBack()} />
                <Button title="PROXIMO" onPress={() => nav.navigate('Tela02')} />
            </View>
        </View>
    );
}

const estilos = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e3f2fd',
        padding: 20,
    },
    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#0d47a1',
        marginBottom: 20,
        textAlign: 'center',
    },
    item: {
        backgroundColor: '#ffffff',
        padding: 15,
        borderRadius: 8,
        marginBottom: 10,
    },
    nome: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222',
    },
    categoria: {
        fontSize: 15,
        color: '#555',
        marginTop: 4,
        textTransform: 'capitalize',
    },
    botoes: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 15,
    },
});

export default Tela01;
