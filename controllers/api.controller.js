import { fetchBitcoinPrice, fetchDogImage, fetchPosts } from "../services/thirdParty.service.js"

export const getPosts = async(req, res, next) => {
    try {
        const data = await fetchPosts();
        return res.json({ success: true, data })

    } catch (error) {
        next(error);
    }
}

export const getBitCoinPrice = async(req, res, next) => {
    try {
        const data = await fetchBitcoinPrice();
        return res.json({ success: true, data });
    } catch (error) {
        next(error)
    }
}

export const getDogImage = async(req, res, next) => {
    try {
        const data = await fetchDogImage();
        return res.json({ success: true, data });

    } catch (error) {
        next(error)
    }
}