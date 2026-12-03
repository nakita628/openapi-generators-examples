import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListStackSetOperations = os.getActionListStackSetOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListStackSetOperations = os.postActionListStackSetOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
