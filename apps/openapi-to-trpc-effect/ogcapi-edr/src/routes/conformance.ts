import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const conformanceRouter = t.router({
  getConformance: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ conformsTo: Schema.Array(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
