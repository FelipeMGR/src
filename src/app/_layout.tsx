import { Stack } from 'expo-router';
import Colors from '../constants/Colors';

export default function RootLayout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: Colors.primary,
                },
                headerTintColor: Colors.text,
            }}
        >
            <Stack.Screen
                name="index"
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="screens/HomeScreen"
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="screens/CalcularScreen"
                options={{ title: 'Calcular Drink' }}
            />

            <Stack.Screen
                name="screens/BebidaScreen"
                options={{ title: 'Cadastrar Bebidas' }}
            />

            <Stack.Screen
                name="screens/HistoricoScreen"
                options={{ title: 'Histórico' }}
            />
        </Stack>
    );
}