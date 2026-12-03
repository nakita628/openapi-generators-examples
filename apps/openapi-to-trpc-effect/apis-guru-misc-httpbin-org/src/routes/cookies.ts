import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const cookiesRouter = t.router({
  getCookies: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCookiesDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCookiesSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCookiesSetNameValue: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, value: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
