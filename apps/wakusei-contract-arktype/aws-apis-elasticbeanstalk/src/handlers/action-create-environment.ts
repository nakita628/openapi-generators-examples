import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateEnvironment = os.getActionCreateEnvironment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateEnvironment = os.postActionCreateEnvironment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
