import axios from "axios";

const API_URL = "https://6a2aea31b687a7d5cbc4a743.mockapi.io/rides-history";

// save completed/rejected ride
export const saveRideHistory = async (ride) => {
  try {
    await axios.post(API_URL, ride);
  } catch (error) {
    console.log("History save error:", error);
  }
};

// fetch history
export const getRideHistory = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};