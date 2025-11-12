import {Navigate, Outlet, useLocation} from "react-router-dom"
import { useAuth } from '../context/AuthContext'
import { useEffect } from "react"
import NavigationLoading from "../Components/common/NavigationLoading"

const ProtectedRoutes = () => {
    const {user, loading, loc, location } = useAuth()
    const Location = useLocation()

    useEffect(() => {
      loc(Location.pathname)
    }, [Location.pathname, location])
    
    if(loading) return <NavigationLoading/>

    return user? <Outlet /> : <Navigate to = "/"/>
}

export default ProtectedRoutes
