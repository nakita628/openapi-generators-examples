import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ActionSchema, AlpnPolicyValueSchema, CertificateSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyListenerRouter = t.router({
  getActionModifyListener: t.procedure
    .input(
      v.object({
        ListenerArn: v.string(),
        Port: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        Protocol: v.optional(
          v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
        ),
        SslPolicy: v.optional(v.string()),
        Certificates: v.optional(v.array(CertificateSchema)),
        DefaultActions: v.optional(v.array(ActionSchema)),
        AlpnPolicy: v.optional(v.array(AlpnPolicyValueSchema)),
        Action: v.literal('ModifyListener'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyListener: t.procedure
    .input(v.object({ Action: v.literal('ModifyListener'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
