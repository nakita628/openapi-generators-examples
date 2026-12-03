import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTrafficMirrorFilters =
  os.getActionDescribeTrafficMirrorFilters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTrafficMirrorFilters =
  os.postActionDescribeTrafficMirrorFilters.handler(async ({ input }) => { throw new Error('Not implemented') })
