import { fetchGetCarData } from "../../api/getCars"
import { CarModel } from "./model"

export const loadCarData = async (id: number, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>) => {
    try{
        const response = await fetchGetCarData(id);
        if(response){
            setCarData(response)
        }
    }catch(e){
        console.log('API Error: ', e);
    }

}