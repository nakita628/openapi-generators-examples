import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionTerminateEnvironment = os.getActionTerminateEnvironment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionTerminateEnvironment = os.postActionTerminateEnvironment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
