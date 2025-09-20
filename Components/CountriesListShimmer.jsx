import React from 'react'
import './CountriesListShimmer.css'
const CountriesListShimmer = () => {
    // const array=new Array(10).fill(1)
    Array.from({length:10}).map((el,i)=>{
        return <div className='country-card card-shimmer'></div>
    })
  return (
    <div className='countries-container'>
        {
            Array.from({length:10}).map((el,i)=>{
                return (
                <div key={i} className='country-card shimmer-card'>
                    <div className="flag-container"></div>
                    <div className="card-text">
                        <h3 className='card-text'></h3>
                        <p></p>
                        <p></p>
                        <p></p>
                    </div>
                </div>
                
            )
            })
        }
    </div>
  )
}

export default CountriesListShimmer
