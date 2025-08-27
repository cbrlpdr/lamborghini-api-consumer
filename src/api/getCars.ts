import axios from "axios"
import { CAR_API_BASE_URL } from "../consts/car"
import { CarModel } from "../components/CardView/model"

interface APIResponse {
    cars: CarModel[]
}

export const fetchGetCarData = async (id: number) => {
    try{
        const response = await axios.get<APIResponse>(CAR_API_BASE_URL)
        const carData = response.data.cars.find((car) => car.id === id || null);

        return carData;
    } catch(error) {
        console.log('API Error: ', error)
    }
}