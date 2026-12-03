import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVerifiedAccessInstanceLoggingConfigurations =
  os.getActionDescribeVerifiedAccessInstanceLoggingConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeVerifiedAccessInstanceLoggingConfigurations =
  os.postActionDescribeVerifiedAccessInstanceLoggingConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
