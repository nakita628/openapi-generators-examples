import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteVpcEndpoints = os.getActionDeleteVpcEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteVpcEndpoints = os.postActionDeleteVpcEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
