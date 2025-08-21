import React from "react";
import { Text, View, ImageBackground, StyleSheet, Image } from "react-native";

const WelcomeScreen = () => {
  return (
    <ImageBackground
      style={styles.background}
      source={require("../assets/background.jpg")}
    >
      <Image
        style={styles.logo}
        source={require("../assets/logo.png")}
      />
      
      <View style={styles.logoContainer}>
        <Text style={styles.setText}>Welcome to the App!</Text>
      </View>

      <View style={styles.loginButton}>
        <Text style={styles.buttonText}>LOGIN</Text>
      </View>
      <View style={styles.registerButton}>
        <Text style={styles.buttonText}>REGISTER</Text>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    width: 350,
    height: 600,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  loginButton: {
    width: 350,
    height: 50,
    backgroundColor: "pink",
    borderRadius: 25,
    justifyContent: "center",   // จัดให้อยู่กึ่งกลางแนวตั้ง
    alignItems: "center",       // จัดให้อยู่กึ่งกลางแนวนอน
    marginVertical: 10,
  },
  registerButton: {
    width: 350,
    height: 50,
    backgroundColor: "purple",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
  },
  logo: {
    width: 100,
    height: 100,
    position: "absolute",
    top: 70,
  },
  logoContainer: {
    position: "absolute",
    top: 200,
    alignItems: "center",
  },
  setText: {
    color: "black",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  buttonText: {
    color: "Black",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default WelcomeScreen;
