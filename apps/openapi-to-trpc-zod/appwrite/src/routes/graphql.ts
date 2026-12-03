import { initTRPC, TRPCError } from '@trpc/server'
import { AnySchema } from '../components'

const t = initTRPC.create()

export const graphqlRouter = t.router({
  postGraphql: t.procedure.output(AnySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGraphqlMutation: t.procedure.output(AnySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
