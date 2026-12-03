import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QueryRequestSchema, QueryResponseSchema } from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  postQuery: t.procedure
    .input(Schema.toStandardSchemaV1(QueryRequestSchema))
    .output(Schema.toStandardSchemaV1(QueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
