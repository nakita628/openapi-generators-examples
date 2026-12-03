import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PayRunObjectSchema, PayRunSchema, PayRunsSchema } from '../components'

const t = initTRPC.create()

export const PayRunsRouter = t.router({
  getPayRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(Schema.Literals(['Draft', 'Posted'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayRunsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRuns: t.procedure
    .input(Schema.toStandardSchemaV1(PayRunSchema))
    .output(Schema.toStandardSchemaV1(PayRunObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayRunsPayRunID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ PayRunID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(PayRunObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
