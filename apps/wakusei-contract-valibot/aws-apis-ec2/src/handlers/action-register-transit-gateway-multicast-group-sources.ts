import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRegisterTransitGatewayMulticastGroupSources =
  os.getActionRegisterTransitGatewayMulticastGroupSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRegisterTransitGatewayMulticastGroupSources =
  os.postActionRegisterTransitGatewayMulticastGroupSources.handler(async ({ input }) => { throw new Error('Not implemented') })
