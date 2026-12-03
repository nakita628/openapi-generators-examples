import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTransitGatewayMulticastDomain =
  os.getActionDeleteTransitGatewayMulticastDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteTransitGatewayMulticastDomain =
  os.postActionDeleteTransitGatewayMulticastDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
