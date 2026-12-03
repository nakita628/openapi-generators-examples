import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          ids: Schema.optionalKey(Schema.String),
          genres: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          bpm: Schema.optionalKey(
            Schema.Struct({
              from: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Return tracks with at least this bpm value',
                  jsonSchemaExamples: [123],
                }),
              ),
              to: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Return tracks with at most this bpm value',
                  jsonSchemaExamples: [456],
                }),
              ),
            }),
          ),
          duration: Schema.optionalKey(
            Schema.Struct({
              from: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Return tracks with at least this duration value',
                  jsonSchemaExamples: [123456],
                }),
              ),
              to: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Return tracks with at most this duration value',
                  jsonSchemaExamples: [456789],
                }),
              ),
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              from: Schema.optionalKey(
                Schema.String.annotate({
                  description: '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or later',
                  jsonSchemaExamples: ['2020-12-24T00:00:00.000Z'],
                }),
              ),
              to: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '(yyyy-mm-dd hh:mm:ss) return tracks created at this date or earlier',
                  jsonSchemaExamples: ['2020-12-26T00:00:00.000Z'],
                }),
              ),
            }),
          ),
          access: Schema.optionalKey(
            Schema.Array(Schema.Literals(['playable', 'preview', 'blocked'])),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          linked_partitioning: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([TracksSchema, TracksListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTracks: t.procedure.output(Schema.toStandardSchemaV1(TrackSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTracksTrackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.Number.check(Schema.isInt()),
          secret_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTracksTrackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.Number.check(Schema.isInt()),
          track: Schema.Struct({
            commentable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
            description: Schema.optionalKey(Schema.String),
            downloadable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
            embeddable_by: Schema.optionalKey(
              Schema.Literals(['all', 'me', 'none']).annotate({
                description: 'who can embed this track "all", "me", or "none"',
              }),
            ),
            genre: Schema.optionalKey(Schema.String),
            isrc: Schema.optionalKey(Schema.String),
            label_name: Schema.optionalKey(Schema.String),
            license: Schema.optionalKey(
              Schema.Literals([
                'no-rights-reserved',
                'all-rights-reserved',
                'cc-by',
                'cc-by-nc',
                'cc-by-nd',
                'cc-by-sa',
                'cc-by-nc-nd',
                'cc-by-nc-sa',
              ]).annotate({
                description:
                  'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
              }),
            ),
            permalink: Schema.optionalKey(Schema.String),
            purchase_url: Schema.optionalKey(Schema.String),
            release: Schema.optionalKey(Schema.String),
            release_date: Schema.optionalKey(
              Schema.String.annotate({
                description: 'string, formatted as yyyy-mm-dd, representing release date',
              }),
            ),
            sharing: Schema.Literals(['public', 'private']).pipe(
              Schema.withDecodingDefault(Effect.succeed('public')),
            ),
            streamable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
            tag_list: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
              }),
            ),
            title: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTracksTrackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ track_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          linked_partitioning: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([CommentsSchema, CommentsListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTracksTrackIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.Number.check(Schema.isInt()),
          comment: Schema.optionalKey(
            Schema.Struct({
              body: Schema.String.annotate({
                description: "Comment's content",
                jsonSchemaExamples: ['test comment'],
              }),
              timestamp: Schema.optionalKey(
                Schema.Union([Schema.String, Schema.Number]).annotate({
                  description:
                    'Timestamp of a comment. String or float representation is supported',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdFavoriters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdRelated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.Number.check(Schema.isInt()),
          access: Schema.optionalKey(
            Schema.Array(Schema.Literals(['playable', 'preview', 'blocked'])),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          linked_partitioning: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([TracksSchema, TracksListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdReposters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetaUsersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksTrackIdStreams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          track_id: Schema.Number.check(Schema.isInt()),
          secret_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
