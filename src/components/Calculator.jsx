import React, { useState } from 'react';
import Display from './Display';
import Button from './Button';

import clearIcon from '../assets/clear.png';
import dividirIcon from '../assets/dividir.png';
import historialIcon from '../assets/historial.png';
import basuraIcon from '../assets/basura.png';

function Calculator() {
  const [valor, setValor] = useState('0');
  const [primerNumero, setPrimerNumero] = useState(null);
  const [operacion, setOperacion] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [mostrarHistorial, setMostrarHistorial] = useState(false);

  const handleButtonClick = (numero) => {
    setValor((prev) => (prev === '0' ? numero : prev + numero));
  };

  const handleOperation = (op) => {
    setPrimerNumero(valor);
    setOperacion(op);
    setValor('0');
  };

 const calculate = () => {
  if (primerNumero === null || operacion === null) return;

  const num1 = parseFloat(primerNumero);
  const num2 = parseFloat(valor);
  let resultado;

  if (operacion === '+') resultado = num1 + num2;
  if (operacion === '-') resultado = num1 - num2;
  if (operacion === '*') resultado = num1 * num2;

  if (operacion === '/') {
    if (num2 === 0) {
      setValor('Error');
      return;
    }

    resultado = num1 / num2;
    resultado = parseFloat(resultado.toFixed(4));
  }

  const resultadoFinal = resultado.toString();

  setHistorial((prev) => [
    {
      operacion: `${primerNumero} ${operacion} ${valor} =`,
      resultado: resultadoFinal,
    },
    ...prev,
  ]);

  setValor(resultadoFinal);
  setPrimerNumero(null);
  setOperacion(null);
};

  const clear = () => {
    setValor('0');
    setPrimerNumero(null);
    setOperacion(null);
  };

  const deleteLastDigit = () => {
    setValor((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0'));
  };

  const toggleHistorial = () => {
  setMostrarHistorial((prev) => !prev);
};

const clearHistorial = () => {
  setHistorial([]);
};

return (
  <div className="app">
    <h1 className="title">Calculadora</h1>

    <div className="calculator">
      <button className="history-toggle-btn" onClick={toggleHistorial}>
        <img src={historialIcon} alt="Historial" />
      </button>

      {mostrarHistorial && (
        <div className="history-overlay">
          <div className="history-content">
            {historial.length === 0 ? (
              <p className="empty-history">No hay operaciones todavía.</p>
            ) : (
              <div className="history-list">
                {historial.map((item, index) => (
                  <div className="history-item" key={index}>
                    <span>{item.operacion}</span>
                    <strong>{item.resultado}</strong>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button className="trash-history-btn" onClick={clearHistorial}>
            <img src={basuraIcon} alt="Eliminar historial" />
          </button>
        </div>
      )}

      <Display value={valor} />

      <Button label="7" onClick={() => handleButtonClick('7')} />
      <Button label="8" onClick={() => handleButtonClick('8')} />
      <Button label="9" onClick={() => handleButtonClick('9')} />
      <Button label="AC"image={clearIcon}iconClass="clear-icon" onClick={clear}/>

      <Button label="4" onClick={() => handleButtonClick('4')} />
      <Button label="5" onClick={() => handleButtonClick('5')} />
      <Button label="6" onClick={() => handleButtonClick('6')} />
      <Button label="←" onClick={deleteLastDigit} />

      <Button label="1" onClick={() => handleButtonClick('1')} />
      <Button label="2" onClick={() => handleButtonClick('2')} />
      <Button label="3" onClick={() => handleButtonClick('3')} />
      <Button label="-" onClick={() => handleOperation('-')} />

      <Button label="0" onClick={() => handleButtonClick('0')} />
      <Button label="/"image={dividirIcon}iconClass="divide-icon" onClick={() => handleOperation('/')}/>

      <Button label="*" onClick={() => handleOperation('*')} />
      <Button label="+" onClick={() => handleOperation('+')} />

      <Button label="=" onClick={calculate} />
    </div>
  </div>
);
}

export default Calculator;