import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOmnichannelOneTimeOrders = os.getOmnichannelOneTimeOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOmnichannelOneTimeOrdersOmnichannelOneTimeOrderId =
  os.getOmnichannelOneTimeOrdersOmnichannelOneTimeOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
