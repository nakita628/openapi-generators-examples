import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LiveStreamResponseSchema, OpenLiveStreamDtoSchema } from '../components'

const t = initTRPC.create()

export const LiveStreamsRouter = t.router({
  postLiveStreamsClose: t.procedure.input(z.object({ liveStreamId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLiveStreamsOpen: t.procedure
    .input(
      z.object({
        openToken: z.string().exactOptional(),
        userId: z.uuid().exactOptional(),
        playSessionId: z.string().exactOptional(),
        maxStreamingBitrate: z.int32().exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        audioStreamIndex: z.int32().exactOptional(),
        subtitleStreamIndex: z.int32().exactOptional(),
        maxAudioChannels: z.int32().exactOptional(),
        itemId: z.uuid().exactOptional(),
        enableDirectPlay: z.boolean().exactOptional(),
        enableDirectStream: z.boolean().exactOptional(),
        alwaysBurnInSubtitleWhenTranscoding: z.boolean().exactOptional(),
        body: OpenLiveStreamDtoSchema.meta({ description: 'Open live stream dto.' }),
      }),
    )
    .output(LiveStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
