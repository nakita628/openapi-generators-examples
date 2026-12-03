import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { APIRequestSchema } from '../components'

const t = initTRPC.create()

export const activityRouter = t.router({
  getActivity: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 50),
          v.metadata({ examples: [10] }),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [50] }),
        ),
      }),
    )
    .output(v.array(APIRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
