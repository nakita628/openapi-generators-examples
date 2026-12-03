import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        q: z.string(),
        ids: z.string().exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        linked_partitioning: z.boolean().exactOptional(),
      }),
    )
    .output(z.xor([UsersSchema, UsersListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(z.object({ user_id: z.int() }))
    .output(CompleteUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdComments: t.procedure
    .input(
      z.object({
        user_id: z.int(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(CommentsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFavorites: t.procedure
    .input(
      z.object({
        user_id: z.int(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        linked_partitioning: z.boolean().exactOptional(),
      }),
    )
    .output(z.xor([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowers: t.procedure
    .input(
      z.object({ user_id: z.int(), limit: z.int().min(1).max(200).default(50).exactOptional() }),
    )
    .output(z.xor([UsersSchema, UsersListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowings: t.procedure
    .input(
      z.object({ user_id: z.int(), limit: z.int().min(1).max(200).default(50).exactOptional() }),
    )
    .output(z.xor([UsersSchema, UsersListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdFollowingsFollowingId: t.procedure
    .input(z.object({ user_id: z.int(), following_id: z.int() }))
    .output(CompleteUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdLikesTracks: t.procedure
    .input(
      z.object({
        user_id: z.int(),
        access: z.array(z.enum(['playable', 'preview', 'blocked'])).exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        linked_partitioning: z.boolean().exactOptional(),
      }),
    )
    .output(z.xor([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPlaylists: t.procedure
    .input(
      z.object({
        user_id: z.int(),
        access: z.array(z.enum(['playable', 'preview', 'blocked'])).exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        linked_partitioning: z.boolean().exactOptional(),
      }),
    )
    .output(z.xor([PlaylistsSchema, PlaylistsArraySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdTracks: t.procedure
    .input(
      z.object({
        user_id: z.int(),
        access: z.array(z.enum(['playable', 'preview', 'blocked'])).exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        linked_partitioning: z.boolean().exactOptional(),
      }),
    )
    .output(z.xor([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdWebProfiles: t.procedure
    .input(
      z.object({ user_id: z.int(), limit: z.int().min(1).max(200).default(50).exactOptional() }),
    )
    .output(WebProfilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
