import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommentSchema,
  CommentsListSchema,
  CommentsSchema,
  MetaUsersSchema,
  StreamsSchema,
  TrackSchema,
  TracksListSchema,
  TracksSchema,
  UsersListSchema,
} from '../components'

const t = initTRPC.create()

export const tracksRouter = t.router({
  getTracks: t.procedure
    .input(
      z.object({
        q: z.string(),
        ids: z.string().exactOptional(),
        genres: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        bpm: z
          .object({
            from: z
              .int()
              .meta({ description: 'Return tracks with at least this bpm value', examples: [123] })
              .exactOptional(),
            to: z
              .int()
              .meta({ description: 'Return tracks with at most this bpm value', examples: [456] })
              .exactOptional(),
          })
          .exactOptional(),
        duration: z
          .object({
            from: z
              .int()
              .meta({
                description: 'Return tracks with at least this duration value',
                examples: [123456],
              })
              .exactOptional(),
            to: z
              .int()
              .meta({
                description: 'Return tracks with at most this duration value',
                examples: [456789],
              })
              .exactOptional(),
          })
          .exactOptional(),
        created_at: z
          .object({
            from: z
              .string()
              .meta({
                description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
                examples: ['2020-12-24T00:00:00.000Z'],
              })
              .exactOptional(),
            to: z
              .string()
              .meta({
                description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
                examples: ['2020-12-26T00:00:00.000Z'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        access: z.array(z.enum(['playable', 'preview', 'blocked'])).exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        linked_partitioning: z.boolean().exactOptional(),
      }),
    )
    .output(z.xor([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTracks: t.procedure.output(TrackSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTracksTrackId: t.procedure
    .input(z.object({ track_id: z.int(), secret_token: z.string().exactOptional() }))
    .output(TrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTracksTrackId: t.procedure
    .input(
      z.object({
        track_id: z.int(),
        track: z
          .object({
            commentable: z.boolean().default(true).exactOptional(),
            description: z.string().exactOptional(),
            downloadable: z.boolean().default(true).exactOptional(),
            embeddable_by: z
              .enum(['all', 'me', 'none'])
              .meta({ description: 'who can embed this track "all", "me", or "none"' })
              .exactOptional(),
            genre: z.string().exactOptional(),
            isrc: z.string().exactOptional(),
            label_name: z.string().exactOptional(),
            license: z
              .enum([
                'no-rights-reserved',
                'all-rights-reserved',
                'cc-by',
                'cc-by-nc',
                'cc-by-nd',
                'cc-by-sa',
                'cc-by-nc-nd',
                'cc-by-nc-sa',
              ])
              .meta({
                description:
                  'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
              })
              .exactOptional(),
            permalink: z.string().exactOptional(),
            purchase_url: z.string().exactOptional(),
            release: z.string().exactOptional(),
            release_date: z
              .string()
              .meta({ description: 'string, formatted as yyyy-mm-dd, representing release date' })
              .exactOptional(),
            sharing: z.enum(['public', 'private']).default('public').exactOptional(),
            streamable: z.boolean().default(true).exactOptional(),
            tag_list: z
              .string()
              .meta({
                description:
                  'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
              })
              .exactOptional(),
            title: z.string().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(TrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTracksTrackId: t.procedure.input(z.object({ track_id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTracksTrackIdComments: t.procedure
    .input(
      z.object({
        track_id: z.int(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        linked_partitioning: z.boolean().exactOptional(),
      }),
    )
    .output(z.xor([CommentsSchema, CommentsListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTracksTrackIdComments: t.procedure
    .input(
      z.object({
        track_id: z.int(),
        comment: z
          .object({
            body: z.string().meta({ description: "Comment's content", examples: ['test comment'] }),
            timestamp: z
              .xor([z.string(), z.number()])
              .meta({
                description: 'Timestamp of a comment. String or float representation is supported',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdFavoriters: t.procedure
    .input(
      z.object({
        track_id: z.int(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(UsersListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdRelated: t.procedure
    .input(
      z.object({
        track_id: z.int(),
        access: z.array(z.enum(['playable', 'preview', 'blocked'])).exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        linked_partitioning: z.boolean().exactOptional(),
      }),
    )
    .output(z.xor([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdReposters: t.procedure
    .input(
      z.object({ track_id: z.int(), limit: z.int().min(1).max(200).default(50).exactOptional() }),
    )
    .output(MetaUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdStreams: t.procedure
    .input(z.object({ track_id: z.int(), secret_token: z.string().exactOptional() }))
    .output(StreamsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
