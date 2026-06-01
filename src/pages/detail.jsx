import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"

const Detail = () => {
    let params = useParams()
    let [detail, setDetail] = useState({})
    let getOne = async () => {
        let url = `http://localhost:3000/list/${params.id}`
        let res = await axios.get(url)
        console.log(res.data)
        setDetail(res.data)
    }
    useEffect(() => {
        getOne()
    }, [])
    return (
        <div>
            <h1>详情</h1>
            <div>{detail.name}</div>
            <div>{detail.sjk}</div>
            <div>{detail.cate}</div>
            <div>{detail.year}</div>
        </div>
    )
}
export default Detail
