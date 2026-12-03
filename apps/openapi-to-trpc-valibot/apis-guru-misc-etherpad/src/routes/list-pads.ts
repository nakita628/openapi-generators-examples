import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const listPadsRouter = t.router({
  getListPads: t.procedure
    .input(v.partial(v.object({ groupID: v.string() })))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ padIDs: v.array(v.string()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListPads: t.procedure
    .input(v.partial(v.object({ groupID: v.string() })))
    .output(
      v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.partial(v.object({ padIDs: v.array(v.string()) })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
