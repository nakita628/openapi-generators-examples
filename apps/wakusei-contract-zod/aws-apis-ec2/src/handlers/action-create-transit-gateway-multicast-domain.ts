import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTransitGatewayMulticastDomain =
  os.getActionCreateTransitGatewayMulticastDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateTransitGatewayMulticastDomain =
  os.postActionCreateTransitGatewayMulticastDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
