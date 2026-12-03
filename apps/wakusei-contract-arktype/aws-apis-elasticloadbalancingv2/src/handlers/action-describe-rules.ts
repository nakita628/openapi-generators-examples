import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeRules = os.getActionDescribeRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeRules = os.postActionDescribeRules.handler(async ({ input }) => { throw new Error('Not implemented') })
