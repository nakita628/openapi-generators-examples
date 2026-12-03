import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListResponsePlansOutputSchema } from '../components'

const t = initTRPC.create()

export const listResponsePlansRouter = t.router({
  postListResponsePlans: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListResponsePlansOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
