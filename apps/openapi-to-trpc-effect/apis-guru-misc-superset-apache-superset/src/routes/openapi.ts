import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const openapiRouter = t.router({
  getOpenapiVersionOpenapi: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
