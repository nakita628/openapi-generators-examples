import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsApp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatsDb: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
