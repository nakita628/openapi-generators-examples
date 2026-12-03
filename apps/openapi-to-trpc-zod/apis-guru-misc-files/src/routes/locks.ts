import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LockEntitySchema } from '../components'

const t = initTRPC.create()

export const locksRouter = t.router({
  getLocksPath: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        path: z.string(),
        include_children: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(LockEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocksPath: t.procedure
    .input(z.object({ path: z.string() }))
    .output(LockEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocksPath: t.procedure
    .input(z.object({ path: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
