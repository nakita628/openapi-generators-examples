import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const baggageRouter = t.router({
  getBaggageBaggagetripandcontactSearchID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ searchID: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
