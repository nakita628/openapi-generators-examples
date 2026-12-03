import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPermissionGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const permissionGroupMaxResultsRouter = t.router({
  getPermissionGroupMaxResults: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
      }),
    )
    .output(ListPermissionGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
