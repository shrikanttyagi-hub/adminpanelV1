import React from 'react'
import './button.scss';

type ButtonProps = {
    text: string,
    icon?: React.ReactNode,
    className ?: string
}

const button = ({text, icon,className}: ButtonProps) => {
  return (
    <div className={`${className} flex items-center gap-2`}>
      {icon}
      {text}
    </div>
  )
}

export default button
