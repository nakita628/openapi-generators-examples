import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateStackInstances = os.getActionCreateStackInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateStackInstances = os.postActionCreateStackInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
