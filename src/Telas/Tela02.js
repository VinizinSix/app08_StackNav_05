import React, { useState } from 'react';
import { Button, StyleSheet, Switch, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function Tela02() {
    const nav = useNavigation();
    const [indicacoes, setIndicacoes] = useState(false);
    const [modoEscuro, setModoEscuro] = useState(false);

    return (
        <View style={[estilos.container, modoEscuro && estilos.containerEscuro]}>
            <Text style={[estilos.titulo, modoEscuro && estilos.textoClaro]}>Preferencias</Text>

            <View style={estilos.linha}>
                <Text style={[estilos.texto, modoEscuro && estilos.textoClaro]}>
                    Receber indicaçoes de filmes
                </Text>
                <Switch value={indicacoes} onValueChange={setIndicacoes} />
            </View>

            <View style={estilos.linha}>
                <Text style={[estilos.texto, modoEscuro && estilos.textoClaro]}>
                    Ativar modo escuro
                </Text>
                <Switch value={modoEscuro} onValueChange={setModoEscuro} />
            </View>

            <Text style={[estilos.resultado, modoEscuro && estilos.textoClaro]}>
                Indicacoes: {indicacoes ? 'ativadas' : 'desativadas'}
            </Text>

            <View style={estilos.botoes}>
                <Button title="VOLTAR" onPress={() => nav.goBack()} />
                <Button title="PROXIMO" onPress={() => nav.navigate('Tela03')} />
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
    containerEscuro: {
        backgroundColor: '#263238',
    },
    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#0d47a1',
        marginBottom: 30,
        textAlign: 'center',
    },
    linha: {
        backgroundColor: '#ffffff',
        padding: 15,
        borderRadius: 8,
        marginBottom: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    texto: {
        fontSize: 17,
        color: '#222',
        flex: 1,
    },
    textoClaro: {
        color: '#ffffff',
    },
    resultado: {
        fontSize: 18,
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 30,
        color: '#333',
        fontWeight: 'bold',
    },
    botoes: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
});

export default Tela02;
