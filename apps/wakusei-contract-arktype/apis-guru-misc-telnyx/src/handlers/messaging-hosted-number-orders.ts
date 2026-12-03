import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMessagingHostedNumberOrders = os.getMessagingHostedNumberOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMessagingHostedNumberOrders = os.postMessagingHostedNumberOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagingHostedNumberOrdersId = os.getMessagingHostedNumberOrdersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMessagingHostedNumberOrdersIdActionsFileUpload =
  os.postMessagingHostedNumberOrdersIdActionsFileUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
