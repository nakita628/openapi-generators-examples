import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPromoteReadReplicaDBCluster = os.getActionPromoteReadReplicaDBCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionPromoteReadReplicaDBCluster =
  os.postActionPromoteReadReplicaDBCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
