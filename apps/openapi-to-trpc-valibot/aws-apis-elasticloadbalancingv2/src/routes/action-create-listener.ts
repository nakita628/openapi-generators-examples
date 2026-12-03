import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ActionSchema, AlpnPolicyValueSchema, CertificateSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateListenerRouter = t.router({
  getActionCreateListener: t.procedure
    .input(
      v.object({
        LoadBalancerArn: v.string(),
        Protocol: v.optional(
          v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
        ),
        Port: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        SslPolicy: v.optional(v.string()),
        Certificates: v.optional(v.array(CertificateSchema)),
        DefaultActions: v.array(ActionSchema),
        AlpnPolicy: v.optional(v.array(AlpnPolicyValueSchema)),
        Tags: v.optional(v.pipe(v.array(TagSchema), v.minLength(1))),
        Action: v.literal('CreateListener'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateListener: t.procedure
    .input(v.object({ Action: v.literal('CreateListener'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
