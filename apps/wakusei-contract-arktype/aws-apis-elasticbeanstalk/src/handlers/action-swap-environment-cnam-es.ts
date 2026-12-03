import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSwapEnvironmentCNAMEs = os.getActionSwapEnvironmentCNAMEs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSwapEnvironmentCNAMEs = os.postActionSwapEnvironmentCNAMEs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
