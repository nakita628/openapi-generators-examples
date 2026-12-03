import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListReplicationSetsOutputSchema } from '../components'

const t = initTRPC.create()

export const listReplicationSetsRouter = t.router({
  postListReplicationSets: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListReplicationSetsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
