import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rejectCertificateTransferRouter = t.router({
  patchRejectCertificateTransferCertificateId: t.procedure
    .input(
      v.object({
        certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        rejectReason: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(128)),
            v.description('The reason the certificate transfer was rejected.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
