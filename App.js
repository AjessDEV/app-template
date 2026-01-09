import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useFonts } from "expo-font";
import { StyleSheet, View } from "react-native";
import HomeScreen from "./src/screens/home";

const Stack = createNativeStackNavigator();

export default function App() {
  const [fontLoaded] = useFonts({
    GabaritoRegular: require("./assets/fonts/Gabarito-Regular.ttf"),
    GabaritoSemiBold: require("./assets/fonts/Gabarito-SemiBold.ttf"),
    GabaritoBold: require("./assets/fonts/Gabarito-Bold.ttf"),
    GabaritoBlack: require("./assets/fonts/Gabarito-ExtraBold.ttf"),
  });

  if (!fontLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <NavigationContainer>
      <Stack.Navigator
          initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111111",
  },
});