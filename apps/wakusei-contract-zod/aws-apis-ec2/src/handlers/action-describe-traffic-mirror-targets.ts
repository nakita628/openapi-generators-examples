import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTrafficMirrorTargets =
  os.getActionDescribeTrafficMirrorTargets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTrafficMirrorTargets =
  os.postActionDescribeTrafficMirrorTargets.handler(async ({ input }) => { throw new Error('Not implemented') })
