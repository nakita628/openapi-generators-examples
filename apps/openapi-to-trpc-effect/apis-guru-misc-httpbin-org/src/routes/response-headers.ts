import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const responseHeadersRouter = t.router({
  getResponseHeaders: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResponseHeaders: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
