import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TransferCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const transferCertificateRouter = t.router({
  patchTransferCertificateCertificateIdTargetAwsAccount: t.procedure
    .input(
      v.object({
        certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        targetAwsAccount: v.pipe(v.string(), v.regex(/[0-9]+/), v.codePoints(12)),
        transferMessage: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(128)),
            v.description('The transfer message.'),
          ),
        ),
      }),
    )
    .output(TransferCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
