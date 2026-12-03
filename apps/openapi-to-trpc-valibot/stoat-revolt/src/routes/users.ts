import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ target: IdSchema }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersTarget: t.procedure
    .input(
      v.object({
        target: IdSchema,
        display_name: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^[^\u200B\n\r]+$/),
                v.minCodePoints(2),
                v.maxCodePoints(32),
              ),
            ),
            v.description('New display name'),
          ),
        ),
        pronouns: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24))),
            v.description('New pronouns'),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
            v.description('Attachment Id for avatar'),
          ),
        ),
        status: v.optional(v.pipe(v.nullable(UserStatusSchema), v.description('New user status'))),
        profile: v.optional(
          v.pipe(
            v.nullable(DataUserProfileSchema),
            v.description('New user profile data\n\nThis is applied as a partial.'),
          ),
        ),
        badges: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Bitfield of user badges'),
          ),
        ),
        flags: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Enum of user flags'),
          ),
        ),
        remove: v.pipe(
          v.optional(v.array(FieldsUserSchema), []),
          v.description('Fields to remove from user object'),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTargetFlags: t.procedure
    .input(v.object({ target: IdSchema }))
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
  getUsersTargetDefaultAvatar: t.procedure.input(v.object({ target: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTargetProfile: t.procedure
    .input(v.object({ target: IdSchema }))
    .output(UserProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersDms: t.procedure.output(v.array(ChannelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTargetDm: t.procedure
    .input(v.object({ target: IdSchema }))
    .output(ChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTargetMutual: t.procedure
    .input(v.object({ target: IdSchema }))
    .output(MutualResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersTargetFriend: t.procedure
    .input(v.object({ target: IdSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTargetFriend: t.procedure
    .input(v.object({ target: IdSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersTargetBlock: t.procedure
    .input(v.object({ target: IdSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTargetBlock: t.procedure
    .input(v.object({ target: IdSchema }))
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
