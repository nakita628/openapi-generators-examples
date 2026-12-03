import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCustomGatewayPaymentOwnershipId = os.postCustomGatewayPaymentOwnershipId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomGatewayRefundOwnershipId = os.postCustomGatewayRefundOwnershipId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
