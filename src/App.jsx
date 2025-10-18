import React from 'react'
import MatrixSumCalculator from './MatrixSumCalculator'

export default function App() {
  return (
    <div className="container">
      <h1>Matrix Sum Calculator</h1>
      <MatrixSumCalculator initialRows={2} initialCols={2} />
    </div>
  )
}
