"use client";

import { useState } from "react";

export default function Home() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState("");
  const [bairro, setBairro] = useState("");
  const [estado, setEstado] = useState("");


  const buscarCep = async () => {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const json = await resposta.json();
    setEndereco(json.logradouro || "");
    setBairro(json.bairro || "");
    setEstado(json.uf || "");
  };

  return (
    <>
      <main className="container">
        <div className="row mt-5 align-items-center">
          <div className="col-6">
            <img src="/undraw_map-dark_g9xq.svg" alt="Imagem 1" className="img-fluid" />
          </div>
          <div className="col-6">
            <form>
              <div className="mb-3 form-group">
                <label htmlFor="cep" className="form-label">
                  CEP
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="cep"
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  onBlur={buscarCep}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="endereco" className="form-label">
                  Endereço
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="endereco"
                  value={endereco}
                  readOnly
                />
              </div>
              <div className="mb-3">
                <label htmlFor="bairro" className="form-label">
                  Bairro
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="bairro"
                  value={bairro}
                  readOnly
                />
              </div>
              <div className="mb-3">
                <label htmlFor="estado" className="form-label">
                  Estado
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="estado"
                  value={estado}
                  readOnly
                />
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
} 