import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAgentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceListAgentsRouter = t.router({
  postXAmzTargetFmrsServiceListAgents: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListAgentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
