import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LockEntitySchema } from '../components'

const t = initTRPC.create()

export const locksRouter = t.router({
  getLocksPath: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        path: v.string(),
        include_children: v.optional(v.boolean()),
      }),
    )
    .output(v.array(LockEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocksPath: t.procedure
    .input(v.object({ path: v.string() }))
    .output(LockEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocksPath: t.procedure
    .input(v.object({ path: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
