import React from 'react'
import { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

const Button = () => {

  const [theme,setTheme] = useContext(ThemeDataContext)

  const themeChange = () => {
    setTheme('dark')
  }
  return (
    <div>
      <button onClick={themeChange}>Change Theme </button>
    </div>
  )
}

export default Button
