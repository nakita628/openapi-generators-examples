import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const versionRouter = t.router({
  getVersion: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
