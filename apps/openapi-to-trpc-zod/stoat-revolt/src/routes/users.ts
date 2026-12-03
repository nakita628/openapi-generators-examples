import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChannelSchema,
  DataChangeUsernameSchema,
  DataSendFriendRequestSchema,
  DataUserProfileSchema,
  FieldsUserSchema,
  FlagResponseSchema,
  IdSchema,
  MutualResponseSchema,
  UserProfileSchema,
  UserSchema,
  UserStatusSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTarget: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersTarget: t.procedure
    .input(
      z.object({
        target: IdSchema,
        display_name: z
          .string()
          .regex(/^[^\u200B\n\r]+$/)
          .min(2)
          .max(32)
          .nullable()
          .meta({ description: 'New display name' })
          .exactOptional(),
        pronouns: z
          .string()
          .min(1)
          .max(24)
          .nullable()
          .meta({ description: 'New pronouns' })
          .exactOptional(),
        avatar: z
          .string()
          .min(1)
          .max(128)
          .nullable()
          .meta({ description: 'Attachment Id for avatar' })
          .exactOptional(),
        status: UserStatusSchema.nullable()
          .meta({ description: 'New user status' })
          .exactOptional(),
        profile: DataUserProfileSchema.nullable()
          .meta({ description: 'New user profile data\n\nThis is applied as a partial.' })
          .exactOptional(),
        badges: z
          .int32()
          .nullable()
          .meta({ description: 'Bitfield of user badges' })
          .exactOptional(),
        flags: z.int32().nullable().meta({ description: 'Enum of user flags' }).exactOptional(),
        remove: z
          .array(FieldsUserSchema)
          .default([])
          .meta({ description: 'Fields to remove from user object' })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTargetFlags: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(FlagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeUsername: t.procedure
    .input(DataChangeUsernameSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTargetDefaultAvatar: t.procedure.input(z.object({ target: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTargetProfile: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(UserProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersDms: t.procedure.output(z.array(ChannelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTargetDm: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(ChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTargetMutual: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(MutualResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersTargetFriend: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTargetFriend: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersTargetBlock: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTargetBlock: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersFriend: t.procedure
    .input(DataSendFriendRequestSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
