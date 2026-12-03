import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListFlowsResponseSchema } from '../components'

const t = initTRPC.create()

export const listFlowsRouter = t.router({
  postListFlows: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListFlowsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
