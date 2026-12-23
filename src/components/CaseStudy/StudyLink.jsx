import React from 'react'
import { IconWorld } from '../Home/Artifacts'

export default function StudyLink({href, children, ...props}) {
  const theme = React.useContext(IconWorld)
  const url = new URL(href,window.location.origin)
  url.searchParams.set('theme',['racing','firenze','keep'][theme])
  return <a {...props} href={url.pathname+url.search+url.hash}>{children}</a>
}
