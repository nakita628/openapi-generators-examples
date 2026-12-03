import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const userMaxResultsRouter = t.router({
  getUserMaxResults: t.procedure
    .input(z.object({ nextToken: z.string().exactOptional(), maxResults: z.int().min(1).max(100) }))
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
