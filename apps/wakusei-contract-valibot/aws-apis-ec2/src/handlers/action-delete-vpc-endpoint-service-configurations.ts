import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteVpcEndpointServiceConfigurations =
  os.getActionDeleteVpcEndpointServiceConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteVpcEndpointServiceConfigurations =
  os.postActionDeleteVpcEndpointServiceConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
