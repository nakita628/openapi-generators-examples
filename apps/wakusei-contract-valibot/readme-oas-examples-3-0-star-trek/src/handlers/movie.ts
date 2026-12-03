import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMovie = os.getMovie.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMovieSearch = os.getMovieSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMovieSearch = os.postMovieSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
