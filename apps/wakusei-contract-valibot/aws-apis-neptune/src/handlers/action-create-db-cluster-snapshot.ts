import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDBClusterSnapshot = os.getActionCreateDBClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateDBClusterSnapshot = os.postActionCreateDBClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
