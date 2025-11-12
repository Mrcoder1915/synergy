import axios from "axios"
// import { useAuth } from "../context/AuthContext"

let getToken = () => null
export const setToken = (fn) => {
    getToken = fn
}




const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
})

api.interceptors.request.use(
    (config) => {
        const accessToken = getToken()
        if(accessToken){
            config.headers.Authorization = `Bearer ${accessToken}`
        }
        return config
    }, (error) => {
        return Promise.reject(error)
    }
)

api.interceptors.response.use(
(response) => response,
async (error) => {
    const originaRequest = error.config

      if (originaRequest.url.includes("/api/refresh")) {
      setToken(() => null)
      return Promise.reject(error)
    }
    if(error.response?.status === 401 && !originaRequest._retry){
        originaRequest._retry = true
        
        try {
            const res = await api.get("/api/refresh")
            const newAccessToken = res.data.accessToken
            if(newAccessToken){
                 setToken(() => newAccessToken)
                // api.defaults.headers.common["Authorization"] = `Bearer ${newAccessToken}`
                originaRequest.headers.Authorization = `Bearer ${newAccessToken}`

                return api(originaRequest)
            }
            
            setToken(() => null)
            window.location.href = "/"
            return Promise.reject(error)
           
        } catch (error) {
            console.error("Refresh fail: ", error);          
            setToken(() => null)
            return Promise.reject(error)
        }
        
    }
    return Promise.reject(error)
}
)



export default api