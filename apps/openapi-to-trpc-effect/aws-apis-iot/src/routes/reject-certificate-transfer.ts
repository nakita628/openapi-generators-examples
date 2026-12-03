import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rejectCertificateTransferRouter = t.router({
  patchRejectCertificateTransferCertificateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateId: Schema.String.check(
            Schema.isPattern(/(0x)?[a-fA-F0-9]+/),
            Schema.makeFilter((input) => [...input].length === 64, {
              expected: 'a string of 64 characters',
            }),
          ),
          rejectReason: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The reason the certificate transfer was rejected.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
