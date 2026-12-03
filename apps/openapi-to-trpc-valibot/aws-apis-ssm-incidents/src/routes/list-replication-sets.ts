import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListReplicationSetsOutputSchema } from '../components'

const t = initTRPC.create()

export const listReplicationSetsRouter = t.router({
  postListReplicationSets: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListReplicationSetsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
