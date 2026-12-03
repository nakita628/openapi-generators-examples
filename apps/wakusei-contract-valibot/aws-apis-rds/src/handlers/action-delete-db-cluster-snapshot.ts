import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteDBClusterSnapshot = os.getActionDeleteDBClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteDBClusterSnapshot = os.postActionDeleteDBClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
