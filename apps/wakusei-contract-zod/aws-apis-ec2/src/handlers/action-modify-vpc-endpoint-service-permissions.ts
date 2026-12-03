import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVpcEndpointServicePermissions =
  os.getActionModifyVpcEndpointServicePermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyVpcEndpointServicePermissions =
  os.postActionModifyVpcEndpointServicePermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
