import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteVpcEndpointConnectionNotifications =
  os.getActionDeleteVpcEndpointConnectionNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteVpcEndpointConnectionNotifications =
  os.postActionDeleteVpcEndpointConnectionNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
