import React from 'react'

const Button = ({style, text, disabled, onClick}) => {
  return (
    <>
    <button
        className={style}
        onClick={onClick}
        disabled={disabled}
    >
        {text}
    </button>
    </>
  )
}

export default Button
