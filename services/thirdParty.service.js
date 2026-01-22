import axios from "axios";

export const fetchPosts = async() => {
    try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
        return res.data;
    } catch (error) {
        console.log(error.message)
    } 
}

export const fetchBitcoinPrice = async() => {
    try {
        const res = await axios.get("https://www.coindesk.com/coindesk-api");
        return res.data;
    } catch (error) {
        console.log(error.message)
    }  
}

export const fetchDogImage = async() => {
    try {
        const res = await axios.get("https://dog.ceo/api/breeds/image/random");
        return res.data;

    } catch (error) {
        console.log(error.message)
    } 
}