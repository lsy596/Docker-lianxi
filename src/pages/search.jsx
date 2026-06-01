import { Header } from "antd/es/layout/layout"
import { Button, SearchBar, Space, Toast, Swiper, Grid, Card, List } from 'antd-mobile'
import { useState, useEffect, use } from 'react'
import { useNavigate } from "react-router-dom"
import axios from "axios"
const Search = () => {
    let navigate = useNavigate()
    let [list, setList] = useState([])

    const getList = async () => {
        let url = `http://localhost:3000/list`
        if (searchname) {
            url += `?name_like=${searchname}`
        }
        let res = await axios.get(url)
        let data = res.data
        setList(data)
    }
    let [searchname, setSearchname] = useState('')
    const search = () => {
        getList()
    }
    useEffect(() => {
        getList()
    }, [])
    return (
        <div>
            <Header>
                <SearchBar placeholder='请输入内容' value={searchname} onChange={setSearchname} />
                <Button onClick={search}>搜索</Button>
            </Header>
            <div>
                
            </div>
            <List>
                {list.map(item => (
                    <List.Item key={item.id} onClick={() => navigate(`/detail/${item.id}`)}>
                        <div>
                            <div>{item.name}</div>
                            <div>{item.sjk}</div>
                            <div>{item.cate}</div>
                            <div>{item.year}</div>
                        </div>
                    </List.Item>
                ))}
            </List>
        </div>
    )
}
export default Search
