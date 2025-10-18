import React, { useState } from 'react'

const MatrixEditor = ({ matrix, setMatrix, title }) => {
  const handleChange = (r, c, value) => {
    setMatrix(prev => {
      const copy = prev.map(row => row.slice())
      copy[r][c] = Number(value) || 0
      return copy
    })
  }

  return (
    <div className="matrix-editor">
      <h4>{title}</h4>
      <table>
        <tbody>
          {matrix.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td key={c}>
                  <input
                    type="number"
                    value={cell}
                    onChange={e => handleChange(r, c, e.target.value)}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function MatrixSumCalculator({ initialRows = 2, initialCols = 2 }) {
  const [rowsA, setRowsA] = useState(initialRows)
  const [colsA, setColsA] = useState(initialCols)
  const [rowsB, setRowsB] = useState(initialRows)
  const [colsB, setColsB] = useState(initialCols)

  const [matrixA, setMatrixA] = useState([])
  const [matrixB, setMatrixB] = useState([])
  const [resultMatrix, setResultMatrix] = useState([])

  const createEmptyMatrix = (r, c) =>
    Array.from({ length: Math.max(0, r) }, () => Array.from({ length: Math.max(0, c) }, () => 0))

  const handleMatrixASetup = () => setMatrixA(createEmptyMatrix(rowsA, colsA))
  const handleMatrixBSetup = () => setMatrixB(createEmptyMatrix(rowsB, colsB))

  const calculateSum = () => {
    if (matrixA.length === 0 || matrixB.length === 0) {
      alert('Both matrices must be initialized')
      return
    }
    if (matrixA.length !== matrixB.length || matrixA[0].length !== matrixB[0].length) {
      alert('Matrix A and Matrix B must have the same dimensions for addition.')
      return
    }
    const result = matrixA.map((row, i) => row.map((val, j) => val + matrixB[i][j]))
    setResultMatrix(result)
  }

  const clearAll = () => {
    setMatrixA([])
    setMatrixB([])
    setResultMatrix([])
  }

  return (
    <div className="matrix-sum">
      <div className="matrix-setup">
        <div className="matrix-block">
          <h3>Matrix A Dimensions</h3>
          <label>
            Rows:
            <input
              type="number"
              value={rowsA}
              onChange={e => setRowsA(Number(e.target.value) || 0)}
              min={0}
            />
          </label>
          <label>
            Columns:
            <input
              type="number"
              value={colsA}
              onChange={e => setColsA(Number(e.target.value) || 0)}
              min={0}
            />
          </label>
          <button onClick={handleMatrixASetup}>Set Matrix A</button>
        </div>

        <div className="matrix-block">
          <h3>Matrix B Dimensions</h3>
          <label>
            Rows:
            <input
              type="number"
              value={rowsB}
              onChange={e => setRowsB(Number(e.target.value) || 0)}
              min={0}
            />
          </label>
          <label>
            Columns:
            <input
              type="number"
              value={colsB}
              onChange={e => setColsB(Number(e.target.value) || 0)}
              min={0}
            />
          </label>
          <button onClick={handleMatrixBSetup}>Set Matrix B</button>
        </div>
      </div>

      <div className="matrices">
        {matrixA.length > 0 && <MatrixEditor matrix={matrixA} setMatrix={setMatrixA} title="Matrix A" />}
        {matrixB.length > 0 && <MatrixEditor matrix={matrixB} setMatrix={setMatrixB} title="Matrix B" />}
      </div>

      <div className="actions">
        {matrixA.length > 0 && matrixB.length > 0 && matrixA.length === matrixB.length && matrixA[0].length === matrixB[0].length && (
          <button onClick={calculateSum}>Calculate Sum</button>
        )}
        <button onClick={clearAll} className="secondary">Clear</button>
      </div>

      {resultMatrix.length > 0 && (
        <div className="result">
          <h3>Result Matrix</h3>
          <table>
            <tbody>
              {resultMatrix.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
