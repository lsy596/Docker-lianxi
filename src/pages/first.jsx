import { UserCircleOutline, ScanningOutline, AaOutline } from 'antd-mobile-icons'
import { Button, SearchBar, Space, Toast, Swiper, Grid, Card, List } from 'antd-mobile'
import { useNavigate } from 'react-router-dom'
const First = () => {
    // 轮播图

    const colors = ['#ace0ff', '#bcffbd', '#e4fabd', '#ffcfac']
    const navigate = useNavigate()
    const items = colors.map((color, index) => (
        <Swiper.Item key={index}>
            <div

                style={{
                    background: color, height: '120px',
                    color: '#ffffff',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: '48px',
                    userSelect: 'none'
                }}
                onClick={() => {
                    Toast.show(`你点击了卡片 ${index + 1}`)
                }}
            >
                {index + 1}
            </div>
        </Swiper.Item >
    ))

    const items2 = colors.map((color, index) => (
        <Swiper.Item key={index}>
            <div

                style={{
                    background: color, height: '120px',
                    color: '#ffffff',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: '48px',
                    userSelect: 'none'
                }}
                onClick={() => {
                    Toast.show(`你点击了卡片 ${index + 1}`)
                }}
            >
                {index + 1}
            </div>
        </Swiper.Item >
    ))
    return (
        <div style={{ backgroundColor: '#cdf0d9', height: '100vh' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: '#70f59e', }}>
                <UserCircleOutline style={{ fontSize: 34 }} />
                <SearchBar placeholder='请输入内容'  onFocus={() => {
                    navigate('/search')
                }}/>
                <ScanningOutline style={{ fontSize: 34 }} />
            </header>
            <Swiper
                loop
                autoplay
                onIndexChange={i => {
                    console.log(i, 'onIndexChange1')
                }}
            >
                {items}
            </Swiper>
            <Grid columns={5} gap={8}>
                <Grid.Item>
                    <div style={{ height: '40px', background: '#ace0ff' }}>
                        <AaOutline style={{ fontSize: 24 }} />
                        <p>数字资源</p>
                    </div>
                </Grid.Item>
                <Grid.Item>
                    <div style={{ height: '40px', background: '#ace0ff' }}>
                        <AaOutline style={{ fontSize: 24 }} />
                        <p>最新活动</p>
                    </div>
                </Grid.Item>
                <Grid.Item>
                    <div style={{ height: '40px', background: '#ace0ff' }}>
                        <AaOutline style={{ fontSize: 24 }} />
                        <p>在线办证</p>
                    </div>
                </Grid.Item>
                <Grid.Item>
                    <div style={{ height: '40px', background: '#ace0ff' }}>
                        <AaOutline style={{ fontSize: 24 }} />
                        <p>我的借阅</p>
                    </div>
                </Grid.Item>
                <Grid.Item>
                    <div style={{ height: '40px', background: '#ace0ff' }}>
                        <AaOutline style={{ fontSize: 24 }} />
                        <p>读者指南</p>
                    </div>
                </Grid.Item>
            </Grid>
            <div style={{ display: 'flex', marginTop: '20px', backgroundColor: '#81e086' }}>
                <div style={{ margin: 20 }}>
                    <h2>资</h2>
                    <h2>讯</h2>
                </div>
                <Card title='党委书记、副馆长陈樱参加202...' >
                    国家图书馆2025年春节开馆...
                </Card>
            </div>
            <div style={{ marginTop: '20px' }}>
                <h1>文津经典诵读</h1>
                <List header='2025-02-19星期三       正月廿二乙巳蛇'>
                    <List.Item>
                        <h3>东风随春归，发我枝上花。</h3>
                        <p>（唐）李白《落日忆山中》</p>
                    </List.Item>
                    <List.Item>
                        <h3>小信成则大信立。</h3>
                        <p>《韩非子·外储说左土》</p>
                    </List.Item>
                </List>
            </div>
            <div style={{ marginTop: '20px' }}>
                <h2>重磅推荐</h2>
                <Swiper
                    trackOffset={10}
                    slideSize={60}
                    style={{
                        '--border-radius': '8px',
                        marginRight: '20px',
                    }}
                    defaultIndex={0}
                >
                    {items2}
                </Swiper>
            </div>
        </div>
    )
}
export default First
