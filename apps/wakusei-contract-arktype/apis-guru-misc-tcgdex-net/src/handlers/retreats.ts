import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRetreats = os.getRetreats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRetreatsRetreat = os.getRetreatsRetreat.handler(async ({ input }) => { throw new Error('Not implemented') })
