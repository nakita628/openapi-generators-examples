import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeType = os.getActionDescribeType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeType = os.postActionDescribeType.handler(async ({ input }) => { throw new Error('Not implemented') })
