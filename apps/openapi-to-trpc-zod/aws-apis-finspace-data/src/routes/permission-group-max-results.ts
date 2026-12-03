import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPermissionGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const permissionGroupMaxResultsRouter = t.router({
  getPermissionGroupMaxResults: t.procedure
    .input(z.object({ nextToken: z.string().exactOptional(), maxResults: z.int().min(1).max(100) }))
    .output(ListPermissionGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
