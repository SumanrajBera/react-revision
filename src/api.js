
const fetchPage = async (page = 1) => {
    const url = `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=20`
    let response = await fetch(url)

    if (!response.ok) {
        return []
    }

    return response.json()
}

export default fetchPage