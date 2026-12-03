import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCardDisputes = os.getCardDisputes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardDisputes = os.postCardDisputes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardDisputesCardDisputeId = os.getCardDisputesCardDisputeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
