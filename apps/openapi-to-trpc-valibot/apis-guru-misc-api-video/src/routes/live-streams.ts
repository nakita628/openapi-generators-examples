import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  LiveStreamCreatePayloadSchema,
  LiveStreamListResponseSchema,
  LiveStreamSchema,
} from '../components'

const t = initTRPC.create()

export const liveStreamsRouter = t.router({
  getLiveStreams: t.procedure
    .input(
      v.object({
        streamKey: v.optional(v.string()),
        name: v.optional(v.string()),
        sortBy: v.optional(v.string()),
        sortOrder: v.optional(v.picklist(['asc', 'desc'])),
        currentPage: v.optional(v.pipe(v.number(), v.integer()), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer()), 25),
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
    .input(v.object({ liveStreamId: v.string() }))
    .output(LiveStreamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveStreamsLiveStreamId: t.procedure
    .input(v.object({ liveStreamId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLiveStreamsLiveStreamId: t.procedure
    .input(
      v.object({
        liveStreamId: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name you want to use for your live stream.'),
            v.metadata({ examples: ['My Live Stream Video'] }),
          ),
        ),
        playerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID for the player associated with a live stream that you want to update.',
            ),
            v.metadata({ examples: ['pl45KFKdlddgk654dspkze'] }),
          ),
        ),
        public: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
            ),
          ),
        ),
        record: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Use this to indicate whether you want the recording on or off. On is true, off is false.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveStreamsLiveStreamIdThumbnail: t.procedure
    .input(v.object({ liveStreamId: v.string() }))
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveStreamsLiveStreamIdThumbnail: t.procedure
    .input(v.object({ liveStreamId: v.string() }))
    .output(LiveStreamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
