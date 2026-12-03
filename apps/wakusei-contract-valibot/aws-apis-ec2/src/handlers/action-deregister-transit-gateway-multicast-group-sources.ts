import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeregisterTransitGatewayMulticastGroupSources =
  os.getActionDeregisterTransitGatewayMulticastGroupSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeregisterTransitGatewayMulticastGroupSources =
  os.postActionDeregisterTransitGatewayMulticastGroupSources.handler(async ({ input }) => { throw new Error('Not implemented') })
