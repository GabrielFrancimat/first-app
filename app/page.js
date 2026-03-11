"use client";

import { useState } from "react";

export default function Home() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [pesquisaRealizada, setPesquisaRealizada] = useState(false);

  const formatarCep = (valor) => {
    const numeros = valor.replace(/\D/g, "").slice(0, 8);
    if (numeros.length > 5) {
      return numeros.slice(0, 5) + "-" + numeros.slice(5);
    }
    return numeros;
  };

  const handleCepChange = (e) => {
    setCep(formatarCep(e.target.value));
    setErro("");
  };

  const buscarCep = async () => {
    const cepLimpo = cep.replace(/\D/g, "");
    if (cepLimpo.length !== 8) {
      setErro("Por favor, informe um CEP valido com 8 digitos.");
      setPesquisaRealizada(true);
      return;
    }

    setLoading(true);
    setErro("");
    setEndereco(null);
    setPesquisaRealizada(true);

    try {
      const res = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await res.json();

      if (data.erro) {
        setErro("CEP nao encontrado. Verifique o numero e tente novamente.");
      } else {
        setEndereco(data);
      }
    } catch {
      setErro("Erro ao conectar com o servico ViaCEP. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") buscarCep();
  };

  const voltarAoInicio = () => {
    setCep("");
    setEndereco(null);
    setErro("");
    setLoading(false);
    setPesquisaRealizada(false);
  };

  const Campo = ({ label, valor }) => (
    <div>
      <div className="result-label">{label}</div>
      <div className={`result-value ${!valor ? "empty" : ""}`}>
        {valor || "Nao informado"}
      </div>
    </div>
  );

  return (
    <section className="hero-section">
      <header className="top-header">
        <div className="container d-flex align-items-center justify-content-between">
          <div className="header-brand">
            <span>Via</span>CEP
          </div>
          <nav aria-label="Menu principal">
            <ul className="header-menu">
              <li>
                <button type="button" className="menu-link" onClick={voltarAoInicio}>
                  Inicio
                </button>
              </li>
              <li>
                <a href="#consulta-cep" className="menu-link">
                  Consulta
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-9 col-lg-7">
            <div className="card-glass" id="consulta-cep">
              <div className="mb-4">
                <h1 className="title-brand">
                  <span>Via</span>CEP
                </h1>
                <p className="subtitle">Consulta de enderecos pelo CEP brasileiro</p>
              </div>

              <hr className="divider" />

              <div className="mb-3">
                <label className="result-label mb-2 d-block">Informe o CEP</label>
                <div className="d-flex gap-2 align-items-center">
                  <div className="cep-input-group flex-grow-1">
                    <input
                      type="text"
                      value={cep}
                      onChange={handleCepChange}
                      onKeyDown={handleKeyDown}
                      placeholder="00000-000"
                      className={erro ? "input-error" : ""}
                      inputMode="numeric"
                    />
                  </div>
                  <button className="btn-buscar" onClick={buscarCep} disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner-small"></span> Buscando
                      </>
                    ) : (
                      <>Buscar</>
                    )}
                  </button>
                </div>
              </div>

              {erro && <div className="error-box mb-3">{erro}</div>}

              {endereco && (
                <div className="result-card mt-4">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="section-title mb-0">Endereco encontrado</div>
                    <span className="badge-cep">{endereco.cep}</span>
                  </div>

                  <div className="row g-3">
                    <div className="col-12">
                      <Campo label="Logradouro" valor={endereco.logradouro} />
                    </div>
                    <div className="col-6">
                      <Campo label="Complemento" valor={endereco.complemento} />
                    </div>
                    <div className="col-6">
                      <Campo label="Bairro" valor={endereco.bairro} />
                    </div>

                    <div className="col-12">
                      <hr className="divider m-0" />
                    </div>

                    <div className="col-8">
                      <Campo label="Cidade" valor={endereco.localidade} />
                    </div>
                    <div className="col-4">
                      <Campo label="Estado" valor={endereco.uf} />
                    </div>
                    <div className="col-6">
                      <Campo label="IBGE" valor={endereco.ibge} />
                    </div>
                    <div className="col-6">
                      <Campo label="DDD" valor={endereco.ddd} />
                    </div>
                    <div className="col-6">
                      <Campo label="SIAFI" valor={endereco.siafi} />
                    </div>
                    <div className="col-6">
                      <Campo label="GIA" valor={endereco.gia} />
                    </div>
                  </div>
                </div>
              )}

              {pesquisaRealizada && !loading && (
                <div className="d-flex justify-content-end mt-3">
                  <button type="button" className="btn-voltar" onClick={voltarAoInicio}>
                    Voltar ao inicio
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
