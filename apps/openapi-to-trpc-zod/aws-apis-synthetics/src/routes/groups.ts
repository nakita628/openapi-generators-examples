import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  postGroups: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
