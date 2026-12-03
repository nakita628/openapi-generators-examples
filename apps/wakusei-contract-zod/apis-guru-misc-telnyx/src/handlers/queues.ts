import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQueuesQueueName = os.getQueuesQueueName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueuesQueueNameCalls = os.getQueuesQueueNameCalls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueuesQueueNameCallsCallControlId = os.getQueuesQueueNameCallsCallControlId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
