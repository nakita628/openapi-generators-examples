import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FormatQueryOutputBodySchema } from '../components'

const t = initTRPC.create()

export const formatQueryRouter = t.router({
  getFormatQuery: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(Schema.toStandardSchemaV1(FormatQueryOutputBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFormatQuery: t.procedure
    .output(Schema.toStandardSchemaV1(FormatQueryOutputBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
