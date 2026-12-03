import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RequestErrorResponseSchema, RequestResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postFormat: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Union([RequestResponseSchema, RequestErrorResponseSchema])),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
