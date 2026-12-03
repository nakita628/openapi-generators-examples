import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const userMaxResultsRouter = t.router({
  getUserMaxResults: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
