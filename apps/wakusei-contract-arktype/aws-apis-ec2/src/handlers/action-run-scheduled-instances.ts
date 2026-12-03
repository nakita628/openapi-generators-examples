import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRunScheduledInstances = os.getActionRunScheduledInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRunScheduledInstances = os.postActionRunScheduledInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
