import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        q: v.string(),
        ids: v.optional(v.string()),
        genres: v.optional(v.string()),
        tags: v.optional(v.string()),
        bpm: v.optional(
          v.partial(
            v.object({
              from: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Return tracks with at least this bpm value'),
                v.metadata({ examples: [123] }),
              ),
              to: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Return tracks with at most this bpm value'),
                v.metadata({ examples: [456] }),
              ),
            }),
          ),
        ),
        duration: v.optional(
          v.partial(
            v.object({
              from: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Return tracks with at least this duration value'),
                v.metadata({ examples: [123456] }),
              ),
              to: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Return tracks with at most this duration value'),
                v.metadata({ examples: [456789] }),
              ),
            }),
          ),
        ),
        created_at: v.optional(
          v.partial(
            v.object({
              from: v.pipe(
                v.string(),
                v.description('(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later'),
                v.metadata({ examples: ['2020-12-24T00:00:00.000Z'] }),
              ),
              to: v.pipe(
                v.string(),
                v.description(
                  '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
                ),
                v.metadata({ examples: ['2020-12-26T00:00:00.000Z'] }),
              ),
            }),
          ),
        ),
        access: v.optional(v.array(v.picklist(['playable', 'preview', 'blocked']))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        linked_partitioning: v.optional(v.boolean()),
      }),
    )
    .output(v.union([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTracks: t.procedure.output(TrackSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTracksTrackId: t.procedure
    .input(
      v.object({ track_id: v.pipe(v.number(), v.integer()), secret_token: v.optional(v.string()) }),
    )
    .output(TrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTracksTrackId: t.procedure
    .input(
      v.object({
        track_id: v.pipe(v.number(), v.integer()),
        track: v.optional(
          v.object({
            commentable: v.optional(v.boolean(), true),
            description: v.optional(v.string()),
            downloadable: v.optional(v.boolean(), true),
            embeddable_by: v.optional(
              v.pipe(
                v.picklist(['all', 'me', 'none']),
                v.description('who can embed this track "all", "me", or "none"'),
              ),
            ),
            genre: v.optional(v.string()),
            isrc: v.optional(v.string()),
            label_name: v.optional(v.string()),
            license: v.optional(
              v.pipe(
                v.picklist([
                  'no-rights-reserved',
                  'all-rights-reserved',
                  'cc-by',
                  'cc-by-nc',
                  'cc-by-nd',
                  'cc-by-sa',
                  'cc-by-nc-nd',
                  'cc-by-nc-sa',
                ]),
                v.description(
                  'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
                ),
              ),
            ),
            permalink: v.optional(v.string()),
            purchase_url: v.optional(v.string()),
            release: v.optional(v.string()),
            release_date: v.optional(
              v.pipe(
                v.string(),
                v.description('string, formatted as yyyy-mm-dd, representing release date'),
              ),
            ),
            sharing: v.optional(v.picklist(['public', 'private']), 'public'),
            streamable: v.optional(v.boolean(), true),
            tag_list: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
                ),
              ),
            ),
            title: v.optional(v.string()),
          }),
        ),
      }),
    )
    .output(TrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTracksTrackId: t.procedure
    .input(v.object({ track_id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdComments: t.procedure
    .input(
      v.object({
        track_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        linked_partitioning: v.optional(v.boolean()),
      }),
    )
    .output(v.union([CommentsSchema, CommentsListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTracksTrackIdComments: t.procedure
    .input(
      v.object({
        track_id: v.pipe(v.number(), v.integer()),
        comment: v.optional(
          v.object({
            body: v.pipe(
              v.string(),
              v.description("Comment's content"),
              v.metadata({ examples: ['test comment'] }),
            ),
            timestamp: v.optional(
              v.pipe(
                v.union([v.string(), v.number()]),
                v.description(
                  'Timestamp of a comment. String or float representation is supported',
                ),
              ),
            ),
          }),
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdFavoriters: t.procedure
    .input(
      v.object({
        track_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(UsersListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdRelated: t.procedure
    .input(
      v.object({
        track_id: v.pipe(v.number(), v.integer()),
        access: v.optional(v.array(v.picklist(['playable', 'preview', 'blocked']))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        linked_partitioning: v.optional(v.boolean()),
      }),
    )
    .output(v.union([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdReposters: t.procedure
    .input(
      v.object({
        track_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(MetaUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdStreams: t.procedure
    .input(
      v.object({ track_id: v.pipe(v.number(), v.integer()), secret_token: v.optional(v.string()) }),
    )
    .output(StreamsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
