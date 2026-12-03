import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrder = os.getOrder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrderOrderId = os.getOrderOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrderOrderIdShippingFulfillment = os.getOrderOrderIdShippingFulfillment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOrderOrderIdShippingFulfillment = os.postOrderOrderIdShippingFulfillment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrderOrderIdShippingFulfillmentFulfillmentId =
  os.getOrderOrderIdShippingFulfillmentFulfillmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrderOrderIdIssueRefund = os.postOrderOrderIdIssueRefund.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
