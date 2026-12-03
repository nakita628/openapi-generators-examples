import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMovies = os.getMovies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMovies = os.postMovies.handler(async ({ input }) => { throw new Error('Not implemented') })
