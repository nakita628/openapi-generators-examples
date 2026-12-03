import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateReplicationGroup = os.getActionCreateReplicationGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateReplicationGroup = os.postActionCreateReplicationGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
