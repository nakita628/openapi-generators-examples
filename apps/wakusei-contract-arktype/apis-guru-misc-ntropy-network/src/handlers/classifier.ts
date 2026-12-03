import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClassifierBusinessBatchId = os.getClassifierBusinessBatchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClassifierConsumerBatchId = os.getClassifierConsumerBatchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
