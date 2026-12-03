import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1CloudPlugin: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ input: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LlmApi: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ input: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
