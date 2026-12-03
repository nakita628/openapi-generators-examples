import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeResize = os.getActionDescribeResize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeResize = os.postActionDescribeResize.handler(async ({ input }) => { throw new Error('Not implemented') })
