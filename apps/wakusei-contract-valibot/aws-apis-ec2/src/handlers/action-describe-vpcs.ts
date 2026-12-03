import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVpcs = os.getActionDescribeVpcs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeVpcs = os.postActionDescribeVpcs.handler(async ({ input }) => { throw new Error('Not implemented') })
