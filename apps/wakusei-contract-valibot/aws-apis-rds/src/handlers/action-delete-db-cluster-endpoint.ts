import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteDBClusterEndpoint = os.getActionDeleteDBClusterEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteDBClusterEndpoint = os.postActionDeleteDBClusterEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
