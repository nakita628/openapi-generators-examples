import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetSendStatistics = os.getActionGetSendStatistics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetSendStatistics = os.postActionGetSendStatistics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
