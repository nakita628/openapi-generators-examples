import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDecreaseReplicaCount = os.getActionDecreaseReplicaCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDecreaseReplicaCount = os.postActionDecreaseReplicaCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
