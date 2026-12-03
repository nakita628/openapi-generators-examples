import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUnmonitorInstances = os.getActionUnmonitorInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUnmonitorInstances = os.postActionUnmonitorInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
