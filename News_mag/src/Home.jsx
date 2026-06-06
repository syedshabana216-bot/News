import React from 'react'

export const Home = () => {
  return (
    <>

      <div
        className='text-center d-flex flex-column justify-content-center align-items-center'
        style={{
          width: "100%",
          minHeight: "70vh",
          background: "#f8fafc",
          padding: "60px 20px"
        }}
      >

        <h1
          style={{
            fontSize: "60px",
            fontWeight: "700",
            color: "#0f172a",
            marginBottom: "25px"
          }}
        >
          📰 Welcome to News Mag
        </h1>

        <p
          style={{
            maxWidth: "950px",
            fontSize: "20px",
            lineHeight: "38px",
            color: "#475569"
          }}
        >
          Your one-stop destination for the latest news and updates
          from around the world. Stay informed with breaking news,
          current events, and in-depth analysis across politics,
          technology, sports, entertainment, and more.

          Our mission is to deliver accurate, fast, and reliable
          information that keeps you connected with what matters most.
          Explore trending stories and stay updated every day with
          News Mag.
        </p>

      </div>

    </>
  )
}

export default Home