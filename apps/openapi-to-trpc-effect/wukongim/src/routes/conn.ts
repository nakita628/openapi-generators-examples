import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectionRequestSchema, SuccessResponseSchema } from '../components'

const t = initTRPC.create()

export const connRouter = t.router({
  postConnRemove: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnKick: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
