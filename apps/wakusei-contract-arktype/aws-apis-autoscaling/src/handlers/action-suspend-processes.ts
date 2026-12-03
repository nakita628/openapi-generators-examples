import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSuspendProcesses = os.getActionSuspendProcesses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSuspendProcesses = os.postActionSuspendProcesses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
