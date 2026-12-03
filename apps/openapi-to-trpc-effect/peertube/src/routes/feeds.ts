import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PodcastChaptersSchema, VideoPrivacySetSchema } from '../components'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeedsVideoCommentsFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
          videoId: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
          accountName: Schema.optionalKey(Schema.String),
          videoChannelId: Schema.optionalKey(Schema.String),
          videoChannelName: Schema.optionalKey(Schema.String),
          isLocal: Schema.optionalKey(Schema.Boolean),
          onLocalVideo: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsVideosFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
          accountId: Schema.optionalKey(Schema.String),
          accountName: Schema.optionalKey(Schema.String),
          videoChannelId: Schema.optionalKey(Schema.String),
          videoChannelName: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          isLocal: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literals([0, 1, 2, 4, 8, 16, 32])),
          privacyOneOf: Schema.optionalKey(VideoPrivacySetSchema),
          hasHLSFiles: Schema.optionalKey(Schema.Boolean),
          hasWebVideoFiles: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsSubscriptionsFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'rss', 'rss2', 'atom', 'atom1', 'json', 'json1']),
          accountId: Schema.String,
          token: Schema.String,
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-createdAt'] })),
          nsfw: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          isLocal: Schema.optionalKey(Schema.Boolean),
          include: Schema.optionalKey(Schema.Literals([0, 1, 2, 4, 8, 16, 32])),
          privacyOneOf: Schema.optionalKey(VideoPrivacySetSchema),
          hasHLSFiles: Schema.optionalKey(Schema.Boolean),
          hasWebVideoFiles: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsPodcastVideosXml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoChannelId: Schema.optionalKey(Schema.String),
          playlistId: Schema.optionalKey(Schema.String),
          enclosurePreference: Schema.optionalKey(Schema.Literals(['video-only', 'audio-only'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsPodcastVideoChaptersJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PodcastChaptersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
