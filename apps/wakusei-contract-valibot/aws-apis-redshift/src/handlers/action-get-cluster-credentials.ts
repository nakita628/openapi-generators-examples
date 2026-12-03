import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetClusterCredentials = os.getActionGetClusterCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetClusterCredentials = os.postActionGetClusterCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
