import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SeldonMessageSchema } from '../components'

const t = initTRPC.create()

export const routeRouter = t.router({
  getRoute: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ json: SeldonMessageSchema })))
    .output(Schema.toStandardSchemaV1(SeldonMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoute: t.procedure.output(Schema.toStandardSchemaV1(SeldonMessageSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
