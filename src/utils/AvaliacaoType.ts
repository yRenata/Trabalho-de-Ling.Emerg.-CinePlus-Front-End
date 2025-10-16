import type { FilmeType } from "./FilmeType"

export type AvaliacaoType = {
  id: number
  clienteId: string
  filmeId: number
  filme: FilmeType
  comentario: string
  nota: number             
  resposta: string | null // resposta do admin (opcional)
  createdAt: string
  updatedAt: string
  denunciado: boolean    // indica se a avaliação foi denunciada
}

