import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const relativeRedirectRouter = t.router({
  getRelativeRedirectN: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ n: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
