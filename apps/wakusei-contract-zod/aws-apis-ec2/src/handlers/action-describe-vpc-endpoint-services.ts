import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVpcEndpointServices = os.getActionDescribeVpcEndpointServices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeVpcEndpointServices =
  os.postActionDescribeVpcEndpointServices.handler(async ({ input }) => { throw new Error('Not implemented') })
