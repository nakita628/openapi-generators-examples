import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVideoGame = os.getVideoGame.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVideoGameSearch = os.getVideoGameSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVideoGameSearch = os.postVideoGameSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
