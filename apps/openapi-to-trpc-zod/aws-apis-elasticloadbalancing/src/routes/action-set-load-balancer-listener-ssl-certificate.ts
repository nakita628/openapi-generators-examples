import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetLoadBalancerListenerSSLCertificateRouter = t.router({
  getActionSetLoadBalancerListenerSSLCertificate: t.procedure
    .input(
      z.object({
        LoadBalancerName: z.string(),
        LoadBalancerPort: z.int(),
        SSLCertificateId: z.string(),
        Action: z.literal('SetLoadBalancerListenerSSLCertificate'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetLoadBalancerListenerSSLCertificate: t.procedure
    .input(
      z.object({
        Action: z.literal('SetLoadBalancerListenerSSLCertificate'),
        Version: z.literal('2012-06-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
