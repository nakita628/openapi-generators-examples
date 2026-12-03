import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TransferCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const transferCertificateRouter = t.router({
  patchTransferCertificateCertificateIdTargetAwsAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateId: Schema.String.check(
            Schema.isPattern(/(0x)?[a-fA-F0-9]+/),
            Schema.makeFilter((input) => [...input].length === 64, {
              expected: 'a string of 64 characters',
            }),
          ),
          targetAwsAccount: Schema.String.check(
            Schema.isPattern(/[0-9]+/),
            Schema.makeFilter((input) => [...input].length === 12, {
              expected: 'a string of 12 characters',
            }),
          ),
          transferMessage: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The transfer message.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
