function Challenge() {
  const valor1 = 10;
  const valor2 = 5;

  const somarValores = () => {
    console.log("A soma é:", valor1 + valor2);
  };

  return (
    <div>
      <h2>Desafio React</h2>
      <p>Valor 1: {valor1}</p>
      <p>Valor 2: {valor2}</p>
      <button onClick={somarValores}>Somar valores</button>
    </div>
  );
}

export default Challenge;
