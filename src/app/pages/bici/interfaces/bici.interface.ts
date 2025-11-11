export interface BiciResponse {
  bicis: Bici[]
}

export interface Bici {
  id: number
  marca: string
  modelo: string
  color: string
  detalles: string
  material: Material
}

export enum Material {
  ALUMINIO = "Aluminio",
  CARBONO = "Carbono",
  ACERO = "Acero",
}
