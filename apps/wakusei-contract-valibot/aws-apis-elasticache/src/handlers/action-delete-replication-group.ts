import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteReplicationGroup = os.getActionDeleteReplicationGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteReplicationGroup = os.postActionDeleteReplicationGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
