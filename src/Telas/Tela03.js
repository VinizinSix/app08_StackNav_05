import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function Tela03() {
    const nav = useNavigation();

    return (
        <View style={estilos.container}>
            <Text style={estilos.titulo}>Resumo do Projeto</Text>

            <Text style={estilos.texto}>
                O app foi criado com o tema Filmes e utiliza componentes estudados em sala:
            </Text>

            <Text style={estilos.lista}>
                - Stack Navigation para mudar de tela{'\n'}
                - FlatList para mostrar os filmes{'\n'}
                - Picker para escolher a categoria{'\n'}
                - Switch para ativar preferencias
            </Text>

            <View style={estilos.botoes}>
                <Button title="VOLTAR" onPress={() => nav.goBack()} />
                <Button title="INICIO" onPress={() => nav.navigate('Principal')} />
            </View>
        </View>
    );
}

const estilos = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e3f2fd',
        padding: 20,
        justifyContent: 'center',
    },
    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#0d47a1',
        marginBottom: 20,
        textAlign: 'center',
    },
    texto: {
        fontSize: 18,
        color: '#333',
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 26,
    },
    lista: {
        fontSize: 17,
        color: '#222',
        backgroundColor: '#ffffff',
        padding: 15,
        borderRadius: 8,
        lineHeight: 28,
        marginBottom: 30,
    },
    botoes: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
});

export default Tela03;
