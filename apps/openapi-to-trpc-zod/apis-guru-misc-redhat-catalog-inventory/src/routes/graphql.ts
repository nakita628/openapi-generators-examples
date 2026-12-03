import { initTRPC, TRPCError } from '@trpc/server'
import { GraphQLRequestSchema, GraphQLResponseSchema } from '../components'

const t = initTRPC.create()

export const graphqlRouter = t.router({
  postGraphql: t.procedure
    .input(GraphQLRequestSchema)
    .output(GraphQLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
