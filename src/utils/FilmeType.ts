import type { GeneroType } from "./GeneroType"

export type FilmeType = {
  id: number
  titulo: string
  ano: number
  preco?: number
  duracao: number
  destaque: boolean
  foto: string
  createdAt: Date
  updatedAt: Date
  tipoAcesso: "PLUS" | "PAGO"
  generoId: number
  genero: GeneroType
  sinopse: string
  avaliacoes?: {
    id: number
    comentario: string
    nota: number
    createdAt: string
    cliente?: {
      id: number
      nome: string
    }
  }[]
}
