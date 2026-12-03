import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TopicListResponseSchema } from '../components'

const t = initTRPC.create()

export const topicsRouter = t.router({
  getTopicsSearch: t.procedure
    .input(
      z.object({ q: z.string(), page: z.int().exactOptional(), limit: z.int().exactOptional() }),
    )
    .output(TopicListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
