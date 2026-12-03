import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeIpams = os.getActionDescribeIpams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeIpams = os.postActionDescribeIpams.handler(async ({ input }) => { throw new Error('Not implemented') })
