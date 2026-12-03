import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSwitchoverReadReplica = os.getActionSwitchoverReadReplica.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSwitchoverReadReplica = os.postActionSwitchoverReadReplica.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
