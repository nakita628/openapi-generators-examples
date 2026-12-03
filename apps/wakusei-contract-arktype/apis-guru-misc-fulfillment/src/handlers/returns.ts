import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReturns = os.getReturns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putReturns = os.putReturns.handler(async ({ input }) => { throw new Error('Not implemented') })
