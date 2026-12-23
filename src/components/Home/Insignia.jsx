import React from 'react'

// Shared silhouettes for the masthead, journal and browser tab.
const creed='M40 2C33 19 15 51 3 62Q24 52 30 57C17 52 31 31 40 17C49 31 63 52 50 57Q56 52 77 62C65 51 47 19 40 2ZM14 60Q27 54 40 68Q53 54 66 60Q53 60 40 76Q27 60 14 60Z'
const wolf='M40 12L50 16 73 4 66 27 76 37 63 35 73 53 57 45 62 65 49 55 45 70 40 76 35 70 31 55 18 65 23 45 7 53 17 35 4 37 14 27 7 4 30 16ZM14 12L23 28 27 20ZM66 12L53 20 57 28ZM18 30L31 44 36 38ZM62 30L44 38 49 44ZM33 20L40 35 47 20 40 26ZM24 53L31 50 27 45ZM56 53L53 45 49 50ZM40 39L33 54 40 51 47 54ZM35 57L40 65 45 57Z'
export function tabIcon(theme){
 if(!theme)return '/Logo.png'
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88"><rect width="88" height="88" rx="16" fill="'+(theme===1?'#fff4de':'#0b1719')+'"/><path transform="translate(4 4)" fill-rule="evenodd" fill="'+(theme===1?'#94251c':'#f2c071')+'" d="'+(theme===1?creed:wolf)+'"/></svg>'
 return 'data:image/svg+xml,'+encodeURIComponent(svg)
}
const shape=path=><path fill="currentColor" fillRule="evenodd" stroke="none" d={path}/>
const pair=child=><>{child}<g transform="translate(80 0) scale(-1 1)">{child}</g></>

export const marks={
 arrow:<path strokeWidth="7" d="M15 65 65 15M18 15h47v47"/> ,
 creed:shape(creed),
 wolf:shape(wolf),
 blade:<><path d="M40 3 34 30l2 8h8l2-8zM40 17v20M29 38h22l-2 34-9 5-9-5zM29 44h22M31 66h18M40 46l6 9-6 8-6-8zM29 40l-8 6 1 6 7-2m22-10 8 6-1 6-7-2M30 59l-7 2 1 6 6-2m20-6 7 2-1 6-6-2"/></>,
 hood:<>{pair(<path d="M40 6Q21 11 17 40l-6 12 14 6-17 10 24-2 8 8M40 28Q29 32 20 50l12-6-4 9 12 10M40 16l-5 7M23 33q3-10 8-14"/>)}{shape('M24 46 40 32 56 46 45 42 40 47 35 42Z')}</>,
 feather:<path d="M12 73Q34 30 63 11M24 53Q16 34 31 19L30 31 40 13 68 5 62 27 49 33 59 32 54 41 38 45 48 46Q41 55 24 53ZM22 53l-7-4m6 7 9 2"/> ,
 codex:<><path d="M20 9h42v51H20a6 6 0 000 12h42V60M15 65V15q0-6 6-6M24 9v51M21 66h36M30 15h26M30 54h26"/><g transform="translate(27 18) scale(.4)">{shape(creed)}</g></>,
 scroll:<><path d="M18 10h44q9 0 9 10H59M18 10a7 7 0 00-7 7v6h12v-6a7 7 0 00-5-7M23 19v40h-8q0 10 9 10h34q-8 0-8-10H23M59 17v26m0 14v12M30 25h22M30 32h19M30 39h10M48 54l-3 9 7-3 4 4 2-10"/><circle cx="53" cy="48" r="8"/></>,
 lily:<>{pair(<path d="M40 5Q26 22 35 33l3 13h-5Q27 15 11 30q-8 13 6 19-2-13 7-10l5 7m4 7q-2 9-13 9 12 8 17-6l-2 12 5 7"/>)}<path d="M26 46h28v7H26zM40 17v23"/></>,
 twin:<>{pair(<path d="M10 9l54 57m-8-2 9-9M16 14l14 6 23 25M10 9l6 20 20 19m28 18 4 5 5-5-6-4"/>)} </>,
 fire:<><path d="M46 5 35 53M42 5l8 2M30 15l12 6 14-1M39 25l-8 24m14-22-7 26M12 69l52-13 3 5-45 13m46-4L17 55l-4 6 44 14M22 55Q13 46 22 31q0 10 6 12l4-14M48 55Q58 45 53 30q6 4 7 13l7-7q2 16-9 20M10 37l-2-6m51-8 4-7M22 18l-4-7"/></>,
 flask:<><path d="M30 8h20l-3 11H33zM29 19h22v6H29zM33 25q0 10-13 19-12 13 7 26h26q19-13 7-26-13-9-13-19M21 51q8 5 19-3t20 1M40 59c-13-4-7-15-2-22q-1 9 4 9l3-7q10 14-5 20Z"/><path d="M29 65h22"/></>,
 lute:<><path d="M42 33Q13 32 9 57q-2 17 17 15 22-4 20-32l24-25-6-6zM17 56l9 9m-5-5 44-47M56 13l8 8m-5-12 10 9M50 18l4 4m8 1 4 4"/><circle cx="32" cy="48" r="8"/></>,
 eclipse:<><path d="M41 13a27 27 0 1 1-7 1l-2 4a23 23 0 1 0 9-1l-5-5 1-8 6 8M18 19l-6-8 2 11m49 0 6-9-1 10M13 43 5 51l10-2m50-3 9 7-10-1M34 66l6 10 5-9"/><circle cx="40" cy="40" r="19" strokeDasharray="22 6 3 6"/></>,
 bestiary:<><path d="M40 23Q26 13 9 16v42q18-2 31 7 13-9 31-7V16q-17-3-31 7v42M4 22v42q20-3 36 6 16-9 36-6V22M47 29l17-4m-17 11 17-4m-17 11 17-4m-17 11 17-4"/><g transform="translate(11 25) scale(.33)">{shape(wolf)}</g></>
}
