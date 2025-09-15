export interface IBook {
    id: string
    author: string,
    name: string,
    owner: string
}
export type IBookUpdate = Omit<Partial<IBook>, "id">