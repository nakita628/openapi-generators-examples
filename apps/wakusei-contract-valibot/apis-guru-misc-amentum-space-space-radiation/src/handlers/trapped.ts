import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTrappedFluxMean = os.getTrappedFluxMean.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTrappedFluxPercentile = os.getTrappedFluxPercentile.handler(async ({ input }) => { throw new Error('Not implemented') })
