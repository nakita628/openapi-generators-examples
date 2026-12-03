import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionBatchDeleteAttributes = os.getActionBatchDeleteAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionBatchDeleteAttributes = os.postActionBatchDeleteAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
