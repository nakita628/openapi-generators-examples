import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAcceptReservedNodeExchange = os.getActionAcceptReservedNodeExchange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAcceptReservedNodeExchange = os.postActionAcceptReservedNodeExchange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
