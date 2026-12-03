import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDisputesDisputeId = os.getDisputesDisputeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDisputes = os.getDisputes.handler(async ({ input }) => { throw new Error('Not implemented') })
