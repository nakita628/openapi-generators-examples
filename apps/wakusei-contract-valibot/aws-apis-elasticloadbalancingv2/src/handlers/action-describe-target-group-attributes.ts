import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTargetGroupAttributes =
  os.getActionDescribeTargetGroupAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTargetGroupAttributes =
  os.postActionDescribeTargetGroupAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
