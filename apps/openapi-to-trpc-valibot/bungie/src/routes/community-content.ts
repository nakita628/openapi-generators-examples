import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ForumPostSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const CommunityContentRouter = t.router({
  getCommunityContentGetSortMediaFilterPage: t.procedure
    .input(
      v.object({
        mediaFilter: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        sort: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(
      v.partial(
        v.object({
          Response: ForumPostSearchResponseSchema,
          ErrorCode: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ThrottleSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ErrorStatus: v.string(),
          Message: v.string(),
          MessageData: v.record(v.string(), v.string()),
          DetailedErrorTrace: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
