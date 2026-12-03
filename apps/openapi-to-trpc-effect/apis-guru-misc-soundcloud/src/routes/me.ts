import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ActivitiesSchema,
  CompleteUserSchema,
  ConnectionSchema,
  ConnectionsSchema,
  PlaylistSchema,
  PlaylistsArraySchema,
  TrackSchema,
  TracksListSchema,
  TracksSchema,
  UserSchema,
  UsersListSchema,
  UsersSchema,
} from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(Schema.toStandardSchemaV1(CompleteUserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: Schema.optionalKey(
            Schema.Array(Schema.Literals(['playable', 'preview', 'blocked'])),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivitiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeActivitiesAllOwn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: Schema.optionalKey(
            Schema.Array(Schema.Literals(['playable', 'preview', 'blocked'])),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivitiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeActivitiesTracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: Schema.optionalKey(
            Schema.Array(Schema.Literals(['playable', 'preview', 'blocked'])),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivitiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    .output(Schema.toStandardSchemaV1(ConnectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeConnectionsConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connection_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFavoritesIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([UsersSchema, UsersListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowersFollowerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ follower_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    .output(Schema.toStandardSchemaV1(Schema.Union([UsersSchema, UsersListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowingsTracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TracksListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowingsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeFollowingsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeFollowingsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeLikesTracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          linked_partitioning: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([TracksSchema, TracksListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePlaylists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistsArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePlaylistsPlaylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ playlist_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          linked_partitioning: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([TracksSchema, TracksListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTracksTrackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ track_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(TrackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
