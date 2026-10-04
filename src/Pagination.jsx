import React, { useEffect, useRef, useState } from 'react'
import fetchPage from './api'
import Post from './Post'

const Pagination = () => {
  const [data, setData] = useState([])
  const [hasMore, setHasMore] = useState(true)
  const page = useRef(0)
  const checkPoint = useRef(null)
  const isFetching = useRef(false)

  const getMore = async () => {
    page.current += 1
    const fetchedData = await fetchPage(page.current)
    if (fetchedData.length == 0) {
      setHasMore(false)
      return
    }
    setData((prev) => [...prev, ...fetchedData])
  }

  async function fetchMore() {
    await getMore()
  }

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !isFetching.current) {
        isFetching.current = true

        fetchMore().finally(() => {
          isFetching.current = false
        })
      }
    })

    observer.observe(checkPoint.current)

    return () => observer.disconnect()
  }, [])

  return (
    <div>
      {
        data.map((el) => <Post key={el.userId + "" + el.id} title={el.title} body={el.body} id={el.userId + "" + el.id} />)
      }
      {hasMore && <div ref={checkPoint}>Loading...</div>}

    </div>
  )
}

export default Pagination