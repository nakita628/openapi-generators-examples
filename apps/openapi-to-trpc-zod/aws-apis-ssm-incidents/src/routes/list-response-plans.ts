import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListResponsePlansOutputSchema } from '../components'

const t = initTRPC.create()

export const listResponsePlansRouter = t.router({
  postListResponsePlans: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListResponsePlansOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
