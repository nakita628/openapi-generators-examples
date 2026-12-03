import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteSigningCertificateRouter = t.router({
  getActionDeleteSigningCertificate: t.procedure
    .input(
      v.object({
        UserName: v.optional(
          v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        CertificateId: v.pipe(
          v.string(),
          v.regex(/[\w]+/),
          v.minCodePoints(24),
          v.maxCodePoints(128),
        ),
        Action: v.literal('DeleteSigningCertificate'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSigningCertificate: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteSigningCertificate'), Version: v.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
