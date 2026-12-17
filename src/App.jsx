import { useState, useRef, useEffect } from "react";
import { IoMdCopy } from "react-icons/io";

function App() {
  const [a1, setA1] = useState("");
  const [b1, setB1] = useState("");
  const [result, setResult] = useState(0);
  const [copied, setCopied] = useState(false);
  const a1InputRef = useRef(null);

  // Funções de ação
  function handleResult() {
    const calculatedResult = a1 - b1 - a1 * 0.4 - 40;
    setResult(calculatedResult);
  }

  function handleReset() {
    setA1("");
    setB1("");
    setResult(0);
    setCopied(false);
    // Focus no input A1
    setTimeout(() => {
      a1InputRef.current?.focus();
    }, 0);
  }

  function handleCopyToClipboard() {
    const textToCopy = result.toFixed(2);
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      // Remove o estado "copied" após 2 segundos
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    });
  }

  // Atalhos de teclado
  useEffect(() => {
    function handleKeyDown(e) {
      const isInput = e.target.tagName === "INPUT";

      // Enter para finalizar
      if (e.key === "Enter") {
        e.preventDefault(); 
        handleResult();
        
        // Remove o foco de qualquer elemento que esteja ativo (como os inputs)
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
        return;
      }

      // Atalhos que só funcionam se não estiver digitando num input
      if (!isInput) {
        if (e.key.toLowerCase() === "r") {
          handleReset();
        } else if (e.key.toLowerCase() === "c") {
          handleCopyToClipboard();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    
  }, [a1, b1, result]);

  function handleA1Change(e) {
    setA1(e.target.value);
  }

  function handleB1Change(e) {
    setB1(e.target.value);
  }

  return (
    <div className="app-container">
      <div className="card">
        <div className="inputs-section">
          <div className="input-group">
            <label htmlFor="a1-input">Valor A1</label>
            <input
              id="a1-input"
              ref={a1InputRef}
              placeholder="Digite o valor"
              autoFocus
              type="number"
              value={a1}
              onChange={handleA1Change}
              className="input-field"
            />
          </div>

          <div className="input-group">
            <label htmlFor="b1-input">Valor B1</label>
            <input
              id="b1-input"
              placeholder="Digite o valor"
              type="number"
              value={b1}
              onChange={handleB1Change}
              className="input-field"
            />
          </div>
        </div>

        <div className="result-section">
          <div className="result-card">
            <span className="result-label">Resultado</span>
            <div className="result-value">{result.toFixed(2)}</div>
            <button
              onClick={handleCopyToClipboard}
              className={`btn btn-copy ${copied ? "copied" : ""}`}
              title="Pressione 'C' fora dos inputs para copiar"
            >
              <span className="btn-text">
                {copied ? "✓ Copiado!" : <><IoMdCopy /> <kbd style={{background: 'transparent', border: '1px solid rgba(255,255,255,0.3)', boxShadow: 'none'}}>C</kbd></>}
              </span>
            </button>
          </div>
        </div>

        <div className="button-group">
          <form onSubmit={(e) => {
            e.preventDefault();
            handleResult();
            // Também tira o foco se o usuário clicar no botão em vez de usar o atalho
            if (document.activeElement instanceof HTMLElement) {
              document.activeElement.blur();
            }
          }}>
            <button type="submit" className="btn btn-primary">
              <span className="btn-text" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                Finalizar <kbd style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', boxShadow: 'none'}}>Enter</kbd>
              </span>
              <span className="btn-icon">→</span>
            </button>
          </form>

          <button onClick={handleReset} className="btn btn-secondary">
            <span className="btn-text">
              <div className="card-header">
                <p className="keyboard-hint">
                  <kbd>R</kbd> para resetar
                </p>
              </div>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
