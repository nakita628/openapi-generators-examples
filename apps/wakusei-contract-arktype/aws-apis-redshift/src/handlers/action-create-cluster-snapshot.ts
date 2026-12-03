import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateClusterSnapshot = os.getActionCreateClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateClusterSnapshot = os.postActionCreateClusterSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
