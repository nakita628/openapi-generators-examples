import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CheckErrorResponseSchema, CheckResponseSchema } from '../components'

const t = initTRPC.create()

export const checkRouter = t.router({
  postCheckFormat: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Union([CheckResponseSchema, CheckErrorResponseSchema])),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
