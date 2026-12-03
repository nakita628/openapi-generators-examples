import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const streamBytesRouter = t.router({
  getStreamBytesN: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ n: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
