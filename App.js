import React, {useState, useEffect} from 'react';
import {FlatList, StatusBar, Text, TextInput, View, StyleSheet, Image} from 'react-native';

let originalData = [];

const styles = StyleSheet.create({
    inputContainer: {
        borderWidth: 1,
        marginVertical: 15,
        marginHorizontal: 10,
    },
    cardContainer: {
        borderWidth: 1,
        marginBottom: 15,
        marginHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,

    },
    cardImage: {
        width: 120,
        height: 180,

    }

})

const App = () => {
    const [myData, setMyData] = useState([]);

    // Add fetch() - Exercise 1A
    useEffect(() => {
        const myurl = "https://onlinecardappwebservice-v0t8.onrender.com/allcards"
        fetch(myurl)
            .then((response) => {
                return response.json();
            })
            .then((myJson) => {
                setMyData(myJson);
                originalData = myJson;
            })
    }, [])

    const FilterData = (text) => {
        if (text != '') {
            let myFilteredData = originalData.filter((item) =>
            item.card_name.toLowerCase().includes(text.toLowerCase()));
            setMyData(myFilteredData);0
        } else {
            setMyData(originalData);
        }
    }

    const renderItem = ({item, index}) => {
        return (
            <View style={styles.cardContainer}>
                <Text>{item.card_name}</Text>
                <Image
                    source={{uri: item.card_pic}}
                    style={styles.cardImage}
                />
            </View>
        );
    };

    return (
        <View>
            <StatusBar/>
            <Text>Search:</Text>
            <TextInput style={styles.inputContainer} onChangeText={(text) => {FilterData(text)}}/>
            <FlatList data={myData} renderItem={renderItem}/>
        </View>
    );
}

export default App;
