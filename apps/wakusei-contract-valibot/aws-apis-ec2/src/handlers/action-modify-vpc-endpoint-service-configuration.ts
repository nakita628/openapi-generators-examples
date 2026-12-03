import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVpcEndpointServiceConfiguration =
  os.getActionModifyVpcEndpointServiceConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyVpcEndpointServiceConfiguration =
  os.postActionModifyVpcEndpointServiceConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
