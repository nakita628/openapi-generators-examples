import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeHosts = os.getActionDescribeHosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeHosts = os.postActionDescribeHosts.handler(async ({ input }) => { throw new Error('Not implemented') })
