import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const exportRouter = t.router({
  getExport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceIds: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
