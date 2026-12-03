import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeFleets = os.getActionDescribeFleets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeFleets = os.postActionDescribeFleets.handler(async ({ input }) => { throw new Error('Not implemented') })
