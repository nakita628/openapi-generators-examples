import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ControlErrorResponseSchema, ControlResponseSchema } from '../components'

const t = initTRPC.create()

export const controlRouter = t.router({
  postControlFormat: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Union([ControlResponseSchema, ControlErrorResponseSchema])),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
