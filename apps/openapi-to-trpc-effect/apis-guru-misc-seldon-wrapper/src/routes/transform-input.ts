import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SeldonMessageSchema } from '../components'

const t = initTRPC.create()

export const transformInputRouter = t.router({
  getTransformInput: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ json: SeldonMessageSchema })))
    .output(Schema.toStandardSchemaV1(SeldonMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformInput: t.procedure
    .output(Schema.toStandardSchemaV1(SeldonMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
