import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchIMAddressResponseSchema, IMAddressResponseSchema } from '../components'

const t = initTRPC.create()

export const routeRouter = t.router({
  getRoute: t.procedure
    .input(v.object({ intranet: v.optional(v.union([v.literal(0), v.literal(1)]), 0) }))
    .output(IMAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRouteBatch: t.procedure
    .input(
      v.object({
        intranet: v.optional(v.union([v.literal(0), v.literal(1)]), 0),
        body: v.pipe(v.array(v.string()), v.metadata({ examples: [['user1', 'user2', 'user3']] })),
      }),
    )
    .output(v.array(BatchIMAddressResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
