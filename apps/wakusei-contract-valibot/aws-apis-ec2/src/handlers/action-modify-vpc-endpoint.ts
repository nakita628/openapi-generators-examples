import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVpcEndpoint = os.getActionModifyVpcEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyVpcEndpoint = os.postActionModifyVpcEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
