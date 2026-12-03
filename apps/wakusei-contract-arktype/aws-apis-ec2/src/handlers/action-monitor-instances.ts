import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionMonitorInstances = os.getActionMonitorInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionMonitorInstances = os.postActionMonitorInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
