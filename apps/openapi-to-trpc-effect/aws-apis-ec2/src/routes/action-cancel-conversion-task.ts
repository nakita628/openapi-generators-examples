import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCancelConversionTaskRouter = t.router({
  getActionCancelConversionTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConversionTaskId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          ReasonMessage: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('CancelConversionTask'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelConversionTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CancelConversionTask'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
