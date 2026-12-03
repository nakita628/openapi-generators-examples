import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TopicListResponseSchema } from '../components'

const t = initTRPC.create()

export const topicsRouter = t.router({
  getTopicsSearch: t.procedure
    .input(
      v.object({
        q: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(TopicListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
