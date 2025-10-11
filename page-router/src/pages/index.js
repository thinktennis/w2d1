// src/pages/index.js
import Link from "next/link";
import Head from "next/head";
import Image from "next/image";

export default function Home() {
  return (

    <div style={{ textAlign: 'center', padding: '40px', maxWidth: '600px', margin: '0 auto' }}>


      <div>
        <Head>
          <title>Home Page</title>
        </Head>
        <h1>欢迎来到w2d1的作业页面</h1>
        <Link href="/about">
          <span> {/* 使用 <span> 或 <div> 作为容器 */}
            先看看About页面
            <Image
              src="/path/to/about.png" // 替换为您的图像路径
              alt="About Page Icon"
              width={20}
              height={20}
            />
          </span>
        </Link>
      </div>

      <h1>Page Route下React Hooks 演示</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li style={{ margin: '10px 0' }}><a href="/useState" style={{ textDecoration: 'none', color: '#0070f3', fontSize: '18px' }}>useState</a></li>
        <li style={{ margin: '10px 0' }}><a href="/useReducer" style={{ textDecoration: 'none', color: '#0070f3', fontSize: '18px' }}>useReducer</a></li>
        <li style={{ margin: '10px 0' }}><a href="/useContext" style={{ textDecoration: 'none', color: '#0070f3', fontSize: '18px' }}>useContext</a></li>
        <li style={{ margin: '10px 0' }}><a href="/useEffect" style={{ textDecoration: 'none', color: '#0070f3', fontSize: '18px' }}>useEffect</a></li>
        <li style={{ margin: '10px 0' }}><a href="/useMemo" style={{ textDecoration: 'none', color: '#0070f3', fontSize: '18px' }}>useMemo</a></li>
        <li style={{ margin: '10px 0' }}><a href="/useCallback" style={{ textDecoration: 'none', color: '#0070f3', fontSize: '18px' }}>useCallback</a></li>
        <li style={{ margin: '10px 0' }}><a href="/useRef" style={{ textDecoration: 'none', color: '#0070f3', fontSize: '18px' }}>useRef</a></li>
        <li style={{ margin: '10px 0' }}><a href="/useLayoutEffect" style={{ textDecoration: 'none', color: '#0070f3', fontSize: '18px' }}>useLayoutEffect</a></li>
      </ul>

    </div>


  );
}
