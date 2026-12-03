import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const outlineSchemaRouter = t.router({
  getOutlineSchemaSchemaVersionStoryOutlineJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ schema_version: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
