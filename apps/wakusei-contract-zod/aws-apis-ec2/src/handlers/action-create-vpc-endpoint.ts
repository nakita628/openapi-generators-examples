import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateVpcEndpoint = os.getActionCreateVpcEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateVpcEndpoint = os.postActionCreateVpcEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
