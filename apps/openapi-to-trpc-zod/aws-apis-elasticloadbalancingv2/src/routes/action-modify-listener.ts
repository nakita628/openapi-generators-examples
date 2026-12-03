import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ActionSchema, AlpnPolicyValueSchema, CertificateSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyListenerRouter = t.router({
  getActionModifyListener: t.procedure
    .input(
      z.object({
        ListenerArn: z.string(),
        Port: z.int().min(1).max(65535).exactOptional(),
        Protocol: z
          .enum(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE'])
          .exactOptional(),
        SslPolicy: z.string().exactOptional(),
        Certificates: z.array(CertificateSchema).exactOptional(),
        DefaultActions: z.array(ActionSchema).exactOptional(),
        AlpnPolicy: z.array(AlpnPolicyValueSchema).exactOptional(),
        Action: z.literal('ModifyListener'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyListener: t.procedure
    .input(z.object({ Action: z.literal('ModifyListener'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
