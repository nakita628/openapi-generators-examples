import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListFleetsResponseSchema } from '../components'

const t = initTRPC.create()

export const listFleetsRouter = t.router({
  postListFleets: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListFleetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
