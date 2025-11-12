import React from 'react'
import { useAuth } from '../context/AuthContext'
import { Navigate, Outlet } from 'react-router-dom'
import NavigationLoading from '../Components/common/NavigationLoading'


const PublicRoutes = () => {
    const {user, loading,location} = useAuth() 
    
    if(loading) return <NavigationLoading/>

  return !user? <Outlet/> : <Navigate to={location} replace/>

}

export default PublicRoutes
