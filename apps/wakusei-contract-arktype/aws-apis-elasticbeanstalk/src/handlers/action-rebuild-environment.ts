import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRebuildEnvironment = os.getActionRebuildEnvironment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRebuildEnvironment = os.postActionRebuildEnvironment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
