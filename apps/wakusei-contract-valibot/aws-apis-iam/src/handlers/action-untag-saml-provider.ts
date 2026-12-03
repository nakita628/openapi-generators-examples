import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUntagSAMLProvider = os.getActionUntagSAMLProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUntagSAMLProvider = os.postActionUntagSAMLProvider.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
