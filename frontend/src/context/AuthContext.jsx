import { useState, useEffect, useContext, createContext, useRef } from 'react'
import LoadingBar from "react-top-loading-bar"
import { setToken } from '../api/axios'
import api from '../api/axios'

const AuthContext = createContext(null)

const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const [accessToken, setAccessToken] = useState(null)
    const [loading, setLoading] = useState(true)
    const location = localStorage.getItem("currentLocation")
    const loadingRef = useRef(null)
    
    const loc = (Loc) => {
        localStorage.setItem("currentLocation", Loc)
    }
    
    useEffect(() => {
        const userAuth =  async () => {
            loadingRef.current.continuousStart()
            try {
                const result = await api.get("/api/auth")
                setUser(result.data)
                console.log("frontend authme: ", result);
                
            } catch (error) {
                console.error("error in authME: ",error)
                setUser(null)
                setAccessToken(null)
            }finally{
                setLoading(false)
                loadingRef.current.complete()
    
            }
        }
        userAuth()
    }, [])


    const login = (userData, token) => {
        setUser(userData)
        setAccessToken(token)
    }
    
    useEffect(() => {
        setToken(() => accessToken)
    }, [accessToken])

    const logout = async () => {
        setLoading(true)
        loadingRef.current?.continuousStart()
        try {
            await api.post("/api/Logout")
            setAccessToken(null)
            setUser(null)
        } catch (error) {
            console.error("error in logout: ",error)
        }finally{
            localStorage.removeItem("currentLocation")
            setLoading(false)
            loadingRef.current?.complete()
        }
        
    }


    const value = {
        user,
        login,
        loading,
        loc,
        location,
        setLoading,
        logout,
        loadingRef,
    }
  return (
    <AuthContext.Provider value={value}>
        <LoadingBar ref={loadingRef} color='green' shadow={true}/>
        {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

export default AuthProvider
