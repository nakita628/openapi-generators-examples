import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeAuthenticationProfiles =
  os.getActionDescribeAuthenticationProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeAuthenticationProfiles =
  os.postActionDescribeAuthenticationProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
