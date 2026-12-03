import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getMe: t.procedure.output(CompleteUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeActivities: t.procedure
    .input(
      v.object({
        access: v.optional(v.array(v.picklist(['playable', 'preview', 'blocked']))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(ActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeActivitiesAllOwn: t.procedure
    .input(
      v.object({
        access: v.optional(v.array(v.picklist(['playable', 'preview', 'blocked']))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(ActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeActivitiesTracks: t.procedure
    .input(
      v.object({
        access: v.optional(v.array(v.picklist(['playable', 'preview', 'blocked']))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(ActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeConnections: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(ConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeConnectionsConnectionId: t.procedure
    .input(v.object({ connection_id: v.pipe(v.number(), v.integer()) }))
    .output(ConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFavoritesIds: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowers: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(v.union([UsersSchema, UsersListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowersFollowerId: t.procedure
    .input(v.object({ follower_id: v.pipe(v.number(), v.integer()) }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowings: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(v.union([UsersSchema, UsersListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowingsTracks: t.procedure
    .input(
      v.object({
        access: v.optional(v.array(v.picklist(['playable', 'preview', 'blocked']))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(TracksListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowingsUserId: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.integer()) }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeFollowingsUserId: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.integer()) }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeFollowingsUserId: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeLikesTracks: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        linked_partitioning: v.optional(v.boolean()),
      }),
    )
    .output(v.union([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePlaylists: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(PlaylistsArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePlaylistsPlaylistId: t.procedure
    .input(v.object({ playlist_id: v.pipe(v.number(), v.integer()) }))
    .output(PlaylistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTracks: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        linked_partitioning: v.optional(v.boolean()),
      }),
    )
    .output(v.union([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTracksTrackId: t.procedure
    .input(v.object({ track_id: v.pipe(v.number(), v.integer()) }))
    .output(TrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
