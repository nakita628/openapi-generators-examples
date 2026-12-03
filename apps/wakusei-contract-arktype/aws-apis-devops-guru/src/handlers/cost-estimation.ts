import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCostEstimation = os.getCostEstimation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCostEstimation = os.putCostEstimation.handler(async ({ input }) => { throw new Error('Not implemented') })
