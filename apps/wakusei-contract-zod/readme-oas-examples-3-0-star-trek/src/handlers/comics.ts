import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getComics = os.getComics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getComicsSearch = os.getComicsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postComicsSearch = os.postComicsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
