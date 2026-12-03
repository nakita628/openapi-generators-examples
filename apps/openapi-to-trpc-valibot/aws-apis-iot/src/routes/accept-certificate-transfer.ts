import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const acceptCertificateTransferRouter = t.router({
  patchAcceptCertificateTransferCertificateId: t.procedure
    .input(
      v.object({
        certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        setAsActive: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
