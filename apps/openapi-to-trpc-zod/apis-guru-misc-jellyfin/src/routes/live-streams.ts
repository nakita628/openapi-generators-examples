import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeviceProfileSchema, LiveStreamResponseSchema, MediaProtocolSchema } from '../components'

const t = initTRPC.create()

export const LiveStreamsRouter = t.router({
  postLiveStreamsClose: t.procedure
    .input(z.object({ liveStreamId: z.string().meta({ description: 'The livestream id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveStreamsOpen: t.procedure
    .input(
      z.object({
        openToken: z.string().nullable().meta({ description: 'The open token.' }).exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'The play session id.' })
          .exactOptional(),
        maxStreamingBitrate: z
          .int32()
          .nullable()
          .meta({ description: 'The maximum streaming bitrate.' })
          .exactOptional(),
        startTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'The start time in ticks.' })
          .exactOptional(),
        audioStreamIndex: z
          .int32()
          .nullable()
          .meta({ description: 'The audio stream index.' })
          .exactOptional(),
        subtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({ description: 'The subtitle stream index.' })
          .exactOptional(),
        maxAudioChannels: z
          .int32()
          .nullable()
          .meta({ description: 'The maximum number of audio channels.' })
          .exactOptional(),
        itemId: z.uuid().nullable().meta({ description: 'The item id.' }).exactOptional(),
        enableDirectPlay: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether to enable direct play. Default: true.' })
          .exactOptional(),
        enableDirectStream: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether to enable direct stream. Default: true.' })
          .exactOptional(),
        AudioStreamIndex: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the audio stream index.' })
          .exactOptional(),
        DeviceProfile: DeviceProfileSchema.exactOptional(),
        DirectPlayProtocols: z
          .array(MediaProtocolSchema)
          .nullable()
          .meta({ description: 'Gets or sets the device play protocols.' })
          .exactOptional(),
        EnableDirectPlay: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether to enable direct play.' })
          .exactOptional(),
        EnableDirectStream: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether to enale direct stream.' })
          .exactOptional(),
        ItemId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the item id.' })
          .exactOptional(),
        MaxAudioChannels: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the max audio channels.' })
          .exactOptional(),
        MaxStreamingBitrate: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the max streaming bitrate.' })
          .exactOptional(),
        OpenToken: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the open token.' })
          .exactOptional(),
        PlaySessionId: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the play session id.' })
          .exactOptional(),
        StartTimeTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'Gets or sets the start time in ticks.' })
          .exactOptional(),
        SubtitleStreamIndex: z
          .int32()
          .nullable()
          .meta({ description: 'Gets or sets the subtitle stream index.' })
          .exactOptional(),
        UserId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the user id.' })
          .exactOptional(),
      }),
    )
    .output(LiveStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
