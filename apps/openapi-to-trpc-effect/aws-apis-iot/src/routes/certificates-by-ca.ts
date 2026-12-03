import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListCertificatesByCAResponseSchema } from '../components'

const t = initTRPC.create()

export const certificatesByCaRouter = t.router({
  getCertificatesByCaCaCertificateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caCertificateId: Schema.String.check(
            Schema.isPattern(/(0x)?[a-fA-F0-9]+/),
            Schema.makeFilter((input) => [...input].length === 64, {
              expected: 'a string of 64 characters',
            }),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
          marker: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z0-9+\/]+={0,2}/),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          isAscendingOrder: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCertificatesByCAResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
