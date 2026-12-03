import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        access: z.array(z.enum(['playable', 'preview', 'blocked'])).exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
      }),
    )
    .output(ActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeActivitiesAllOwn: t.procedure
    .input(
      z.object({
        access: z.array(z.enum(['playable', 'preview', 'blocked'])).exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
      }),
    )
    .output(ActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeActivitiesTracks: t.procedure
    .input(
      z.object({
        access: z.array(z.enum(['playable', 'preview', 'blocked'])).exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
      }),
    )
    .output(ActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeConnections: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(ConnectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeConnectionsConnectionId: t.procedure
    .input(z.object({ connection_id: z.int() }))
    .output(ConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFavoritesIds: t.procedure
    .input(z.object({ limit: z.int().min(1).max(200).default(50).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowers: t.procedure
    .input(z.object({ limit: z.int().min(1).max(200).default(50).exactOptional() }))
    .output(z.xor([UsersSchema, UsersListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowersFollowerId: t.procedure
    .input(z.object({ follower_id: z.int() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowings: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(z.xor([UsersSchema, UsersListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowingsTracks: t.procedure
    .input(
      z.object({
        access: z.array(z.enum(['playable', 'preview', 'blocked'])).exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(TracksListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFollowingsUserId: t.procedure
    .input(z.object({ user_id: z.int() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeFollowingsUserId: t.procedure
    .input(z.object({ user_id: z.int() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeFollowingsUserId: t.procedure.input(z.object({ user_id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeLikesTracks: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        linked_partitioning: z.boolean().exactOptional(),
      }),
    )
    .output(z.xor([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePlaylists: t.procedure
    .input(z.object({ limit: z.int().min(1).max(200).default(50).exactOptional() }))
    .output(PlaylistsArraySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePlaylistsPlaylistId: t.procedure
    .input(z.object({ playlist_id: z.int() }))
    .output(PlaylistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTracks: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        linked_partitioning: z.boolean().exactOptional(),
      }),
    )
    .output(z.xor([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTracksTrackId: t.procedure
    .input(z.object({ track_id: z.int() }))
    .output(TrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
