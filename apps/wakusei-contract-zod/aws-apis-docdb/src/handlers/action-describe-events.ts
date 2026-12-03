import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeEvents = os.getActionDescribeEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeEvents = os.postActionDescribeEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
