import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListStackSetOperationResults =
  os.getActionListStackSetOperationResults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListStackSetOperationResults =
  os.postActionListStackSetOperationResults.handler(async ({ input }) => { throw new Error('Not implemented') })
