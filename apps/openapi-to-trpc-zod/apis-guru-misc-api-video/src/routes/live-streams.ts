import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  LiveStreamCreatePayloadSchema,
  LiveStreamListResponseSchema,
  LiveStreamSchema,
} from '../components'

const t = initTRPC.create()

export const liveStreamsRouter = t.router({
  getLiveStreams: t.procedure
    .input(
      z.object({
        streamKey: z.string().exactOptional(),
        name: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        currentPage: z.int().default(1).exactOptional(),
        pageSize: z.int().default(25).exactOptional(),
      }),
    )
    .output(LiveStreamListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveStreams: t.procedure
    .input(LiveStreamCreatePayloadSchema)
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveStreamsLiveStreamId: t.procedure
    .input(z.object({ liveStreamId: z.string() }))
    .output(LiveStreamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveStreamsLiveStreamId: t.procedure
    .input(z.object({ liveStreamId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLiveStreamsLiveStreamId: t.procedure
    .input(
      z.object({
        liveStreamId: z.string(),
        name: z
          .string()
          .meta({
            description: 'The name you want to use for your live stream.',
            examples: ['My Live Stream Video'],
          })
          .exactOptional(),
        playerId: z
          .string()
          .meta({
            description:
              'The unique ID for the player associated with a live stream that you want to update.',
            examples: ['pl45KFKdlddgk654dspkze'],
          })
          .exactOptional(),
        public: z
          .boolean()
          .meta({
            description:
              'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
          })
          .exactOptional(),
        record: z
          .boolean()
          .meta({
            description:
              'Use this to indicate whether you want the recording on or off. On is true, off is false.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveStreamsLiveStreamIdThumbnail: t.procedure
    .input(z.object({ liveStreamId: z.string() }))
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveStreamsLiveStreamIdThumbnail: t.procedure
    .input(z.object({ liveStreamId: z.string() }))
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
