import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Principal from './src/Telas/Principal';
import Tela01 from './src/Telas/Tela01';
import Tela02 from './src/Telas/Tela02';
import Tela03 from './src/Telas/Tela03';

function App() {
    const Stack = createNativeStackNavigator();
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName='Principal'
                screenOptions={{
                    headerStyle: { backgroundColor: '#102027' },
                    headerTintColor: '#ffffff',
                    headerTitleStyle: { fontWeight: '700' },
                }}
            >
                <Stack.Screen name="Principal" component={Principal} options={{ title: 'App de Filmes' }} />
                <Stack.Screen name="Tela01" component={Tela01} options={{ title: 'Lista de Filmes' }} />
                <Stack.Screen name="Tela02" component={Tela02} options={{ title: 'Preferencias' }} />
                <Stack.Screen name="Tela03" component={Tela03} options={{ title: 'Resumo' }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default App;
