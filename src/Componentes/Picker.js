import React, { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

function Picker({ label, selectedValue, onValueChange, options }) {
    const [aberto, setAberto] = useState(false);
    const selecionado = options.find((opcao) => opcao.value === selectedValue);

    function escolherOpcao(valor) {
        onValueChange(valor);
        setAberto(false);
    }

    return (
        <View style={estilos.container}>
            <Text style={estilos.label}>{label}</Text>
            <Pressable style={estilos.campo} onPress={() => setAberto(true)}>
                <Text style={estilos.valor}>{selecionado ? selecionado.label : 'Selecione'}</Text>
                <Text style={estilos.seta}>v</Text>
            </Pressable>

            <Modal transparent visible={aberto} animationType="fade">
                <Pressable style={estilos.sombra} onPress={() => setAberto(false)}>
                    <View style={estilos.modal}>
                        <Text style={estilos.titulo}>Escolha uma opcao</Text>
                        <FlatList
                            data={options}
                            keyExtractor={(item) => item.value}
                            renderItem={({ item }) => (
                                <Pressable
                                    style={[
                                        estilos.opcao,
                                        item.value === selectedValue && estilos.opcaoAtiva,
                                    ]}
                                    onPress={() => escolherOpcao(item.value)}
                                >
                                    <Text
                                        style={[
                                            estilos.textoOpcao,
                                            item.value === selectedValue && estilos.textoAtivo,
                                        ]}
                                    >
                                        {item.label}
                                    </Text>
                                </Pressable>
                            )}
                        />
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
}

const estilos = StyleSheet.create({
    container: {
        gap: 8,
        marginBottom: 18,
    },
    label: {
        color: '#263238',
        fontSize: 15,
        fontWeight: '700',
    },
    campo: {
        minHeight: 48,
        borderWidth: 1,
        borderColor: '#90a4ae',
        borderRadius: 8,
        backgroundColor: '#ffffff',
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    valor: {
        color: '#1c313a',
        fontSize: 16,
        fontWeight: '600',
    },
    seta: {
        color: '#546e7a',
        fontSize: 18,
        fontWeight: '700',
    },
    sombra: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.45)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    modal: {
        width: '100%',
        maxWidth: 420,
        maxHeight: 420,
        borderRadius: 8,
        backgroundColor: '#ffffff',
        padding: 16,
    },
    titulo: {
        color: '#1c313a',
        fontSize: 18,
        fontWeight: '800',
        marginBottom: 12,
    },
    opcao: {
        minHeight: 46,
        justifyContent: 'center',
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 8,
        backgroundColor: '#eef3f5',
    },
    opcaoAtiva: {
        backgroundColor: '#00695c',
    },
    textoOpcao: {
        color: '#263238',
        fontSize: 16,
        fontWeight: '600',
    },
    textoAtivo: {
        color: '#ffffff',
    },
});

export default Picker;
