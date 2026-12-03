import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ActionSchema, AlpnPolicyValueSchema, CertificateSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateListenerRouter = t.router({
  getActionCreateListener: t.procedure
    .input(
      z.object({
        LoadBalancerArn: z.string(),
        Protocol: z
          .enum(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'])
          .exactOptional(),
        Port: z.int().min(1).max(65535).exactOptional(),
        SslPolicy: z.string().exactOptional(),
        Certificates: z.array(CertificateSchema).exactOptional(),
        DefaultActions: z.array(ActionSchema),
        AlpnPolicy: z.array(AlpnPolicyValueSchema).exactOptional(),
        Tags: z.array(TagSchema).min(1).exactOptional(),
        Action: z.literal('CreateListener'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateListener: t.procedure
    .input(z.object({ Action: z.literal('CreateListener'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
