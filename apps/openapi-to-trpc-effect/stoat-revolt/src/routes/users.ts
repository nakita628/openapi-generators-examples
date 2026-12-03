import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getUsersMe: t.procedure.output(Schema.toStandardSchemaV1(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTarget: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: IdSchema,
          display_name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[^\u200B\n\r]+$/),
                Schema.makeFilter((input) => [...input].length >= 2, {
                  expected: 'a string of at least 2 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 32, {
                  expected: 'a string of at most 32 characters',
                }),
              ),
            ).annotate({ description: 'New display name' }),
          ),
          pronouns: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 24, {
                  expected: 'a string of at most 24 characters',
                }),
              ),
            ).annotate({ description: 'New pronouns' }),
          ),
          avatar: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({ description: 'Attachment Id for avatar' }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(UserStatusSchema).annotate({ description: 'New user status' }),
          ),
          profile: Schema.optionalKey(
            Schema.NullOr(DataUserProfileSchema).annotate({
              description: 'New user profile data\n\nThis is applied as a partial.',
            }),
          ),
          badges: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Bitfield of user badges',
            }),
          ),
          flags: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Enum of user flags',
            }),
          ),
          remove: Schema.Array(FieldsUserSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Fields to remove from user object' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTargetFlags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(FlagResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeUsername: t.procedure
    .input(Schema.toStandardSchemaV1(DataChangeUsernameSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTargetDefaultAvatar: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTargetProfile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(UserProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersDms: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ChannelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTargetDm: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTargetMutual: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(MutualResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersTargetFriend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTargetFriend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersTargetBlock: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTargetBlock: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersFriend: t.procedure
    .input(Schema.toStandardSchemaV1(DataSendFriendRequestSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
