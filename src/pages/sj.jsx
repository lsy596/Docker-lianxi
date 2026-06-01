import { CapsuleTabs } from 'antd-mobile'

const Sj = () => {
  return (
    <div
      style={{ backgroundColor: '#cdf0d9', height: '100vh' }}
    >
      <header>
        <CapsuleTabs>
          <CapsuleTabs.Tab title='图书' key='books'>
           <p>河北导游基础知识</p>
           <p>千家诗</p>
           <p>宋词</p>
          </CapsuleTabs.Tab>
          <CapsuleTabs.Tab title='听书' key='listen'>
            <p>没有内容，快去听书中下载喜欢的内容吧</p>
          </CapsuleTabs.Tab>
          <CapsuleTabs.Tab title='视频' key='videos'>
            <p>没有内容，快去视频中下载喜欢的内容吧</p>
          </CapsuleTabs.Tab>
        </CapsuleTabs>
      </header>
    </div>
  )
}
export default Sj
