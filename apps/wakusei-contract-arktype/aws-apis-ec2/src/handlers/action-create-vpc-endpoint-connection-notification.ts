import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateVpcEndpointConnectionNotification =
  os.getActionCreateVpcEndpointConnectionNotification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateVpcEndpointConnectionNotification =
  os.postActionCreateVpcEndpointConnectionNotification.handler(async ({ input }) => { throw new Error('Not implemented') })
