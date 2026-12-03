import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVpcClassicLinkDnsSupport =
  os.getActionDescribeVpcClassicLinkDnsSupport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeVpcClassicLinkDnsSupport =
  os.postActionDescribeVpcClassicLinkDnsSupport.handler(async ({ input }) => { throw new Error('Not implemented') })
