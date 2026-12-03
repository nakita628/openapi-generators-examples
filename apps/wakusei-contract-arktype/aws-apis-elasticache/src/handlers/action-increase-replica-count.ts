import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionIncreaseReplicaCount = os.getActionIncreaseReplicaCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionIncreaseReplicaCount = os.postActionIncreaseReplicaCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
