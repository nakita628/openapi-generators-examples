import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTrafficMirrorSessions =
  os.getActionDescribeTrafficMirrorSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTrafficMirrorSessions =
  os.postActionDescribeTrafficMirrorSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
