import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommentsListSchema,
  CompleteUserSchema,
  PlaylistsArraySchema,
  PlaylistsSchema,
  TracksListSchema,
  TracksSchema,
  UsersListSchema,
  UsersSchema,
  WebProfilesSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      v.object({
        q: v.string(),
        ids: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        linked_partitioning: v.optional(v.boolean()),
      }),
    )
    .output(v.union([UsersSchema, UsersListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(v.object({ user_id: v.pipe(v.number(), v.integer()) }))
    .output(CompleteUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdComments: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(CommentsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFavorites: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        linked_partitioning: v.optional(v.boolean()),
      }),
    )
    .output(v.union([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowers: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(v.union([UsersSchema, UsersListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowings: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(v.union([UsersSchema, UsersListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowingsFollowingId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        following_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CompleteUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdLikesTracks: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        access: v.optional(v.array(v.picklist(['playable', 'preview', 'blocked']))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        linked_partitioning: v.optional(v.boolean()),
      }),
    )
    .output(v.union([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPlaylists: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        access: v.optional(v.array(v.picklist(['playable', 'preview', 'blocked']))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        linked_partitioning: v.optional(v.boolean()),
      }),
    )
    .output(v.union([PlaylistsSchema, PlaylistsArraySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdTracks: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        access: v.optional(v.array(v.picklist(['playable', 'preview', 'blocked']))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        linked_partitioning: v.optional(v.boolean()),
      }),
    )
    .output(v.union([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdWebProfiles: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(WebProfilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
