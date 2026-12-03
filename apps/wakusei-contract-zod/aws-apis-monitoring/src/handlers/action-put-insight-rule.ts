import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutInsightRule = os.getActionPutInsightRule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPutInsightRule = os.postActionPutInsightRule.handler(async ({ input }) => { throw new Error('Not implemented') })
