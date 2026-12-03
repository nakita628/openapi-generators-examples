import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisableVpcClassicLinkDnsSupport =
  os.getActionDisableVpcClassicLinkDnsSupport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisableVpcClassicLinkDnsSupport =
  os.postActionDisableVpcClassicLinkDnsSupport.handler(async ({ input }) => { throw new Error('Not implemented') })
