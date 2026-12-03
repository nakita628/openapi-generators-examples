import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CertificateSchema } from '../components'

const t = initTRPC.create()

export const ActionAddListenerCertificatesRouter = t.router({
  getActionAddListenerCertificates: t.procedure
    .input(
      v.object({
        ListenerArn: v.string(),
        Certificates: v.array(CertificateSchema),
        Action: v.literal('AddListenerCertificates'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddListenerCertificates: t.procedure
    .input(
      v.object({ Action: v.literal('AddListenerCertificates'), Version: v.literal('2015-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
