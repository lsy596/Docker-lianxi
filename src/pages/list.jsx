import {
  AppOutline,
  MessageOutline,
  MessageFill,
  UnorderedListOutline,
  UserOutline,
  SearchOutline ,
} from 'antd-mobile-icons'
import { Badge, TabBar } from 'antd-mobile'
import { useState } from 'react'
import { useNavigate, Outlet } from 'react-router-dom'

const List = () => {
  const navigate = useNavigate()
  const tabs = [
    {
      key: '/',
      title: '首页',
      icon: <AppOutline />,
      badge: Badge.dot,
    },
    {
      key: '/zy',
      title: '资源',
      icon: <UnorderedListOutline />,
      badge: '5',
    },
    {
      key: '/sj',
      title: '书架',
      icon: (active) =>
        active ? <MessageFill /> : <MessageOutline />,
      badge: '99+',
    },
    {
      key: '/find',
      title: '发现',
      icon: <SearchOutline />,
    },
    {
      key: '/mine',
      title: '我的',
      icon: <UserOutline />,
    },
  ]

  const [activeKey, setActiveKey] = useState('todo')
  return (
    <div>
      <div><Outlet /></div>
      <TabBar style={{position: 'fixed', bottom: 0, left: 0, right: 0}}>
        {tabs.map(item => (
          <TabBar.Item key={item.key} icon={item.icon} title={item.title} onClick={() => navigate(item.key)} />
        ))}
      </TabBar>
    </div>
  )
}
export default List
