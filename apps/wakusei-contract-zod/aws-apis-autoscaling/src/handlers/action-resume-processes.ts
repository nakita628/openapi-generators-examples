import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionResumeProcesses = os.getActionResumeProcesses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionResumeProcesses = os.postActionResumeProcesses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
