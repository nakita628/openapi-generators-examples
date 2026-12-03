import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSearchTransitGatewayMulticastGroups =
  os.getActionSearchTransitGatewayMulticastGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSearchTransitGatewayMulticastGroups =
  os.postActionSearchTransitGatewayMulticastGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
