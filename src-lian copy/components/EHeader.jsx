import React from 'react';
import './EHeader.css'; // 单独抽离样式，便于维护

// E-Header 组件：接收标题、自定义样式等 props
const EHeader = ({ 
  title = '默认标题',  
  className = '',      
  style = {}           
}) => {
  return (
    <div className={`echarts-header ${className}`} style={style}>
      <span className="header-title">{title}</span>
    </div>
  );
};

export default EHeader;