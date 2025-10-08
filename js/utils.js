export function getCookieValue(prop) {

    return document.cookie.split('; ').find(row => row.startsWith(`${prop}=`))?.split('=')[1]

}