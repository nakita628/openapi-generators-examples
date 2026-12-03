import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyCertificatesRouter = t.router({
  getActionModifyCertificates: t.procedure
    .input(
      v.object({
        CertificateIdentifier: v.optional(v.string()),
        RemoveCustomerOverride: v.optional(v.boolean()),
        Action: v.literal('ModifyCertificates'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCertificates: t.procedure
    .input(v.object({ Action: v.literal('ModifyCertificates'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
