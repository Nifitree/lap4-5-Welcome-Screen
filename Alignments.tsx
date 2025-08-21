import React from 'react'
import { Container } from 'react-bootstrap'
import { SafeAreaView, StyleSheet, Text, View, Image, ImageBackground } from 'react-native'

const Alignments = () => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.box}><Text style={styles.text}>BTS</Text></View>
            <View style={styles.box}><Text style={styles.text}>BLACKPINK</Text></View>
            <View style={styles.box}><Text style={styles.text}>EXO</Text></View>
            <View style={styles.box}><Text style={styles.text}>TWICE</Text></View>
            <View style={styles.box}><Text style={styles.text}>NCT</Text></View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'lavenderblush',
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10
    },
    box: {
        backgroundColor: '#FF69B4',
        width: 120,
        height: 100,
        margin: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3
    },
    text: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold'
    }
})

export default Alignments
