import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCashFlow = os.getCashFlow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCashFlowConsolidated = os.getCashFlowConsolidated.handler(async ({ input }) => { throw new Error('Not implemented') })
