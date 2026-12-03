import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDBClusterEndpoint = os.getActionCreateDBClusterEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateDBClusterEndpoint = os.postActionCreateDBClusterEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
