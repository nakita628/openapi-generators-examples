import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQueues = os.getQueues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueues = os.postQueues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQueuesQueueName = os.deleteQueuesQueueName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueuesQueueNameConfig = os.getQueuesQueueNameConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQueuesQueueNameConfig = os.putQueuesQueueNameConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueuesQueueNameDataQueueMessageId = os.getQueuesQueueNameDataQueueMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQueuesQueueNameMessages = os.getQueuesQueueNameMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQueuesQueueNameMessages = os.postQueuesQueueNameMessages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteQueuesQueueNameMessagesQueueMessageId =
  os.deleteQueuesQueueNameMessagesQueueMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
