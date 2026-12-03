import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionTerminateInstances = os.getActionTerminateInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionTerminateInstances = os.postActionTerminateInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
