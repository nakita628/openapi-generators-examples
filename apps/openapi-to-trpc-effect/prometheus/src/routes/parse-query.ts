import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ParseQueryOutputBodySchema } from '../components'

const t = initTRPC.create()

export const parseQueryRouter = t.router({
  getParseQuery: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(Schema.toStandardSchemaV1(ParseQueryOutputBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParseQuery: t.procedure
    .output(Schema.toStandardSchemaV1(ParseQueryOutputBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
