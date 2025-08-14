import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

export const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useLocalStorage('user', null)

  function login(u) { setUser(u) }
  function logout() { setUser(null) }

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() { return useContext(UserContext) }
