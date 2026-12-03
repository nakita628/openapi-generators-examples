import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const delayRouter = t.router({
  getDelayDelay: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ delay: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDelayDelay: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ delay: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDelayDelay: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ delay: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDelayDelay: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ delay: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDelayDelay: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ delay: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  traceDelayDelay: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ delay: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
