import "./AdminDashboard.css";
import { useEffect, useState } from "react";
// IMPORTAÇÕES CORRETAS: Inclui VictoryChart, VictoryBar, VictoryAxis e VictoryTooltip
import {
  VictoryPie,
  VictoryLabel,
  VictoryTheme,
  VictoryChart,
  VictoryBar,
  VictoryAxis,
  VictoryTooltip,
} from "victory";

const apiUrl = import.meta.env.VITE_API_URL;

// Tipos de Dados (MANTIDOS)
type graficoGeneroType = {
  nome: string;
  _count: { filmes: number };
};

type graficoAcessoType = {
  tipoAcesso: "PLUS" | "PAGO";
  _count: { filmes: number };
};

type geralDadosType = {
  clientes: number;
  filmes: number;
  avaliacoes: number;
};

export default function AdminDashboard() {
  const [filmesGenero, setFilmesGenero] = useState<graficoGeneroType[]>([]);
  const [filmesAcesso, setFilmesAcesso] = useState<graficoAcessoType[]>([]);
  const [dados, setDados] = useState<geralDadosType>({} as geralDadosType);

  useEffect(() => {
    async function getDadosGerais() {
      const response = await fetch(`${apiUrl}/dashboard/gerais`);
      const dados = await response.json();
      setDados(dados);
    }
    getDadosGerais();

    async function getDadosGraficoGenero() {
      const response = await fetch(`${apiUrl}/dashboard/filmesGenero`);
      const dados = await response.json();
      setFilmesGenero(dados);
    }
    getDadosGraficoGenero();

    async function getDadosGraficoAcesso() {
      const response = await fetch(`${apiUrl}/dashboard/filmesAcesso`);
      const dados = await response.json();
      setFilmesAcesso(dados);
    }
    getDadosGraficoAcesso();
  }, []);

  // LISTA 1: Filmes por Gênero (MANTIDA)
  const listaFilmesGenero = filmesGenero
    .filter((item) => item._count.filmes > 0)
    .map((item) => ({ x: item.nome, y: item._count.filmes }));

  // LISTA 2: Filmes por Tipo de Acesso (Inclui rótulo para o Tooltip)
  const listaFilmesAcesso = filmesAcesso.map((item) => ({
    x: item.tipoAcesso,
    y: item._count.filmes,
    label: `${item.tipoAcesso}: ${item._count.filmes} filmes`,
  }));

  return (
    <div className="container mt-24">
      <h2 className="text-3xl mb-4 font-bold">Visão Geral do Sistema</h2>

      <div className="w-2/3 flex justify-between mx-auto mb-5">
        {/* CARDS (MANTIDOS) */}
        <div className="border-blue-600 border rounded p-6 w-1/3 me-3">
          <span className="bg-blue-100 text-blue-800 text-xl text-center font-bold mx-auto block px-2.5 py-5 rounded dark:bg-blue-900 dark:text-blue-300">
            {dados.clientes}
          </span>
          <p className="font-bold mt-2 text-center">Nº Clientes</p>
        </div>
        <div className="border-red-600 border rounded p-6 w-1/3 me-3">
          <span className="bg-red-100 text-red-800 text-xl text-center font-bold mx-auto block px-2.5 py-5 rounded dark:bg-red-900 dark:text-red-300">
            {dados.filmes}
          </span>
          <p className="font-bold mt-2 text-center">Nº Filmes</p>
        </div>
        <div className="border-green-600 border rounded p-6 w-1/3">
          <span className="bg-green-100 text-green-800 text-xl text-center font-bold mx-auto block px-2.5 py-5 rounded dark:bg-green-900 dark:text-green-300">
            {dados.avaliacoes}
          </span>
          <p className="font-bold mt-2 text-center">Nº Avaliações</p>
        </div>
      </div>

      <div className="div-graficos">
        {/* GRÁFICO 1: Filmes por Gênero (VictoryPie - MANTIDO) */}
        <div style={{ width: '45%', height: '400px' }}>
            <svg viewBox="30 55 400 400">
              <VictoryPie
                standalone={false}
                width={400}
                height={400}
                data={listaFilmesGenero}
                innerRadius={50}
                labelRadius={80}
                theme={VictoryTheme.clean}
                style={{
                  labels: {
                    fontSize: 10,
                    fill: "#fff",
                    fontFamily: "Arial",
                    fontWeight: "bold",
                  },
                }}
              />
              <VictoryLabel
                textAnchor="middle"
                style={{
                  fontSize: 14,
                  fill: "#333",
                  fontFamily: "Arial",
                  fontWeight: "bold",
                }}
                x={200}
                y={200}
                text={["Filmes", "por Gênero"]}
              />
            </svg>
        </div>

        {/* GRÁFICO 2: Filmes por Tipo de Acesso (VictoryBar - NOVO FORMATO) */}
        <div style={{ position: "relative", width: "45%", height: "400px" }}>
          {listaFilmesAcesso.length > 0 ? (
            // Usa VictoryChart como container principal para Barras e Eixos
            <VictoryChart
              domainPadding={{ x: 50, y: 20 }}
              theme={VictoryTheme.material}
              width={400}
              height={400}
            >
              <VictoryLabel
                textAnchor="middle"
                x={200}
                y={30}
                text="Filmes por Tipo de Acesso"
                style={{ fontSize: 16, fontWeight: "bold" }}
              />

              {/* Eixo X: Tipos de Acesso (PLUS/PAGO) */}
              <VictoryAxis
                tickValues={listaFilmesAcesso.map((item) => item.x)}
                style={{
                  tickLabels: { fontSize: 12, padding: 5, fontWeight: "bold" },
                }}
              />

              {/* Eixo Y: Contagem de Filmes */}
              <VictoryAxis
                dependentAxis
                label="Nº de Filmes"
                tickFormat={(t) => (Math.round(t) === t ? t : "")}
                style={{
                  axisLabel: { padding: 35, fontSize: 10 },
                  tickLabels: { fontSize: 10 },
                }}
              />

              <VictoryBar
                data={listaFilmesAcesso}
                x="x"
                y="y"
                style={{
                  data: {
                    // Cores: PLUS (index 0) = Azul, PAGO (index 1) = Laranja
                    fill: ({ index }) => (index === 0 ? "#03A9F4" : "#FF5722"),
                    width: 50,
                  },
                }}
                labelComponent={<VictoryTooltip style={{ fontSize: 10 }} />}
              />
            </VictoryChart>
          ) : (
            // Mensagem de dados vazios ou carregando (MANTIDA)
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                textAlign: "center",
              }}
            >
              <p className="font-bold text-gray-500">
                {filmesAcesso.length === 0
                  ? "Nenhum dado de acesso encontrado."
                  : "Carregando dados..."}
              </p>
              <p className="text-sm text-gray-400">
                Verifique o endpoint /filmesAcesso.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}