import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGenresAnime = os.getGenresAnime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGenresManga = os.getGenresManga.handler(async ({ input }) => { throw new Error('Not implemented') })
