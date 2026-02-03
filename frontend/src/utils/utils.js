export default function avatarText(text) {
    let arr = text.split(" ");
    if (arr.length === 1) {
        return arr[0].charAt(0).toUpperCase();
    } else if (arr.length > 1) {
        return (arr[0].charAt(0) + arr[1].charAt(0)).toUpperCase();
    } else {
        return "";
    }
}