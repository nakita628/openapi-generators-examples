import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CertificateSchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveListenerCertificatesRouter = t.router({
  getActionRemoveListenerCertificates: t.procedure
    .input(
      z.object({
        ListenerArn: z.string(),
        Certificates: z.array(CertificateSchema),
        Action: z.literal('RemoveListenerCertificates'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveListenerCertificates: t.procedure
    .input(
      z.object({
        Action: z.literal('RemoveListenerCertificates'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
