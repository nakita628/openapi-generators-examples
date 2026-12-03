import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListGraphsResponseSchema } from '../components'

const t = initTRPC.create()

export const graphsRouter = t.router({
  postGraphsList: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListGraphsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
