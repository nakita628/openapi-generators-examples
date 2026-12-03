import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GraphQLRequestSchema, GraphQLResponseSchema } from '../components'

const t = initTRPC.create()

export const graphqlRouter = t.router({
  postGraphql: t.procedure
    .input(Schema.toStandardSchemaV1(GraphQLRequestSchema))
    .output(Schema.toStandardSchemaV1(GraphQLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
