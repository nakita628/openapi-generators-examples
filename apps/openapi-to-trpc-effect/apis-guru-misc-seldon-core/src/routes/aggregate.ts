import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SeldonMessageListSchema, SeldonMessageSchema } from '../components'

const t = initTRPC.create()

export const aggregateRouter = t.router({
  getAggregate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ body: SeldonMessageListSchema })))
    .output(Schema.toStandardSchemaV1(SeldonMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAggregate: t.procedure.output(Schema.toStandardSchemaV1(SeldonMessageSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
