import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPromoteReadReplica = os.getActionPromoteReadReplica.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionPromoteReadReplica = os.postActionPromoteReadReplica.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
