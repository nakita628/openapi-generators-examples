import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QueryRequestBodySchema, QueryResultsSchema } from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  postQuery: t.procedure
    .input(Schema.toStandardSchemaV1(QueryRequestBodySchema))
    .output(Schema.toStandardSchemaV1(QueryResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
