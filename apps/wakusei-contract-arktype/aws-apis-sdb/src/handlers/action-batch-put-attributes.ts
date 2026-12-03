import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionBatchPutAttributes = os.getActionBatchPutAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionBatchPutAttributes = os.postActionBatchPutAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
