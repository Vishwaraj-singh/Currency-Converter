import axios from "axios";

const api = axios.create({
	baseURL: `https://v6.exchangerate-api.com/v6/${import.meta.env.VITE_API_KEY}`

})

export const currencyConverter = async (fromCurrency, toCurrency, amount) => {
	const res = await api.get(`/pair/${fromCurrency}/${toCurrency}/${amount}`)
	return res.data.conversion_result


}