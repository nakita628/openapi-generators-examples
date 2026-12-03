import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FeedConnectionSchema, FeedConnectionsSchema } from '../components'

const t = initTRPC.create()

export const FeedConnectionsRouter = t.router({
  getFeedConnections: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          pageSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
        }),
      ),
    )
    .output(FeedConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedConnections: t.procedure
    .input(FeedConnectionsSchema)
    .output(FeedConnectionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedConnectionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(FeedConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedConnectionsDeleteRequests: t.procedure
    .input(FeedConnectionsSchema)
    .output(FeedConnectionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
