import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetLoadBalancerListenerSSLCertificateRouter = t.router({
  getActionSetLoadBalancerListenerSSLCertificate: t.procedure
    .input(
      v.object({
        LoadBalancerName: v.string(),
        LoadBalancerPort: v.pipe(v.number(), v.integer()),
        SSLCertificateId: v.string(),
        Action: v.literal('SetLoadBalancerListenerSSLCertificate'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetLoadBalancerListenerSSLCertificate: t.procedure
    .input(
      v.object({
        Action: v.literal('SetLoadBalancerListenerSSLCertificate'),
        Version: v.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
