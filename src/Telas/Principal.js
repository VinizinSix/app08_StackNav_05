import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function Principal() {
    const nav = useNavigation();

    return (
        <View style={estilos.container}>
            <Text style={estilos.titulo}>App de Filmes</Text>
            <Text style={estilos.texto}>
                Este projeto mostra uma lista simples de filmes, permite escolher uma categoria
                e marcar se o usuario quer receber indicacoes.
            </Text>

            <Button title="ENTRAR" onPress={() => nav.navigate('Tela01')} />

            <Text style={estilos.rodape}>VINICIUS GABRIEL E VINICIUS SILVA</Text>
        </View>
    );
}

const estilos = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e3f2fd',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    titulo: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#0d47a1',
        marginBottom: 20,
        textAlign: 'center',
    },
    texto: {
        fontSize: 18,
        color: '#333',
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 26,
    },
    rodape: {
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 40,
        color: '#0d47a1',
        textAlign: 'center',
    },
});

export default Principal;
