import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBetComplex = os.postBetComplex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBetSingle = os.postBetSingle.handler(async ({ input }) => { throw new Error('Not implemented') })
