import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAgentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceListAgentsRouter = t.router({
  postXAmzTargetFmrsServiceListAgents: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListAgentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
