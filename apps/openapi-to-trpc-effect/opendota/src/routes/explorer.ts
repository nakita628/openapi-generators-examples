import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const explorerRouter = t.router({
  getExplorer: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sql: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
