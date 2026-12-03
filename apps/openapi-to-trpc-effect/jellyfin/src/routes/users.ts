import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AuthenticateUserByNameSchema,
  AuthenticationResultSchema,
  CreateUserByNameSchema,
  ForgotPasswordDtoSchema,
  ForgotPasswordPinDtoSchema,
  ForgotPasswordResultSchema,
  PinRedeemResultSchema,
  QuickConnectDtoSchema,
  UpdateUserPasswordSchema,
  UserConfigurationSchema,
  UserDtoSchema,
  UserPolicySchema,
} from '../components'

const t = initTRPC.create()

export const UsersRouter = t.router({
  getUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isHidden: Schema.optionalKey(Schema.Boolean),
          isDisabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          body: UserDtoSchema.annotate({ description: 'Class UserDto.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(UserDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String.check(Schema.isUUID()), body: UserPolicySchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAuthenticateByName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        AuthenticateUserByNameSchema.annotate({
          description: 'The authenticate user by name request body.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAuthenticateWithQuickConnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        QuickConnectDtoSchema.annotate({ description: 'The quick connect request body.' }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          body: UserConfigurationSchema.annotate({ description: 'Class UserConfiguration.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersForgotPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        ForgotPasswordDtoSchema.annotate({ description: 'Forgot Password request body DTO.' }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ForgotPasswordResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersForgotPasswordPin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        ForgotPasswordPinDtoSchema.annotate({
          description: 'Forgot Password Pin enter request body DTO.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PinRedeemResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure.output(Schema.toStandardSchemaV1(UserDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersNew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        CreateUserByNameSchema.annotate({ description: 'The create user by name request body.' }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          body: UpdateUserPasswordSchema.annotate({
            description: 'The update user password request body.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersPublic: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
