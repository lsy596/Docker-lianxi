import { Header } from "antd/es/layout/layout"
import { Button, SearchBar, Space, Toast, Swiper, Grid, Card, List, Tabs } from 'antd-mobile'
import { useState, useEffect, use } from 'react'
import { useNavigate } from "react-router-dom"
import axios from "axios"
const Find = () => {
    let navigate = useNavigate()
    let [list, setList] = useState([])

    const getList = async () => {
        let url = `http://localhost:3000/getlist`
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
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20 }}>
                    <h2>图书</h2>
                    <h2>图书馆</h2>
                </div>
                <Header>
                    <SearchBar placeholder='请输入内容' value={searchname} onChange={setSearchname} />
                    <Button onClick={search}>搜索</Button>
                </Header>
                <div>
                    <Tabs>
                        <Tabs.Tab title='实体馆藏' key='fruits'>
                            
                        </Tabs.Tab>
                        <Tabs.Tab title='电子图书' key='vegetables'>
                           
                        </Tabs.Tab>
                        <Tabs.Tab title='音频' key='animals'>
                           
                        </Tabs.Tab>
                        <Tabs.Tab title='视频' key='animals'>
                           
                        </Tabs.Tab>
                    </Tabs>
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
        </div>
    )
}
export default Find
