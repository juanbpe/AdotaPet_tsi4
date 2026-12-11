import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import { buscarUsuarioLogado, removerUsuarioLogado } from '../services/storage'
import { validarToken } from '../services/authService'


function ProtectedRoute({ children }){
    const location = useLocation()
    const token = buscarUsuarioLogado()?.token

    const [status, setStatus] = useState('verificando')

    // valida o token a cada página protegida
    useEffect(() => {
        let ativo = true

        async function verificar(){
            const autorizado = await validarToken(token)

            if(!autorizado){
                removerUsuarioLogado()
            }

            if(ativo){
                setStatus(autorizado ? 'autorizado' : 'negado')
            }
        }

        setStatus('verificando')
        verificar()

        return () => {
            ativo = false
        }
    }, [location.pathname, token])

    if(status === 'verificando'){
        return <p>Verificando acesso...</p>
    }

    if(status === 'negado'){
        return <Navigate to="/login" replace />
    }

    return children
}

export default ProtectedRoute