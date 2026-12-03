import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FeedConnectionSchema, FeedConnectionsSchema } from '../components'

const t = initTRPC.create()

export const FeedConnectionsRouter = t.router({
  getFeedConnections: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .int()
          .meta({ examples: [100] })
          .exactOptional(),
      }),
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
    .input(z.object({ id: z.uuid() }))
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
