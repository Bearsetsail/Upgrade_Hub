export const getAssets = (name: string, folder: string) => {
    return new URL(`../assets/${folder}/${name}`, import.meta.url).href
}