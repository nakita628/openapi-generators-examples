import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetLoadBalancerListenerSSLCertificate =
  os.getActionSetLoadBalancerListenerSSLCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSetLoadBalancerListenerSSLCertificate =
  os.postActionSetLoadBalancerListenerSSLCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
