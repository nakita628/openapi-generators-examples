import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeInstanceEventWindows =
  os.getActionDescribeInstanceEventWindows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeInstanceEventWindows =
  os.postActionDescribeInstanceEventWindows.handler(async ({ input }) => { throw new Error('Not implemented') })
