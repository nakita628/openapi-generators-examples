import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const retreatsRouter = t.router({
  getRetreats: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetreatsRetreat: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ retreat: Schema.String })))
    .output(Schema.toStandardSchemaV1(StringEndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
