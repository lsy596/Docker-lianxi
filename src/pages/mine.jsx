import { List, Switch } from 'antd-mobile'
import { UserCircleOutline } from 'antd-mobile-icons'
const Mine = () => {
  return (
    <div>
        <div style={{display: 'flex', alignItems: 'center',marginTop: '20px'}}>
           <UserCircleOutline style={{ fontSize: 34 }} />
        <p>1563373679</p> 
        </div>
        
      <List header=''>
        <List.Item>我的收藏</List.Item>
        <List.Item>我的点赞</List.Item>
        <List.Item>我的足迹</List.Item>
      </List>

    </div>
  )
}
export default Mine
