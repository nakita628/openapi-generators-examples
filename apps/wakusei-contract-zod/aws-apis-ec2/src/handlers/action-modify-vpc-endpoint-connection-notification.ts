import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVpcEndpointConnectionNotification =
  os.getActionModifyVpcEndpointConnectionNotification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyVpcEndpointConnectionNotification =
  os.postActionModifyVpcEndpointConnectionNotification.handler(async ({ input }) => { throw new Error('Not implemented') })
