import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListGraphsResponseSchema } from '../components'

const t = initTRPC.create()

export const graphsRouter = t.router({
  postGraphsList: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListGraphsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
