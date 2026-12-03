import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyDBClusterEndpoint = os.getActionModifyDBClusterEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyDBClusterEndpoint = os.postActionModifyDBClusterEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
