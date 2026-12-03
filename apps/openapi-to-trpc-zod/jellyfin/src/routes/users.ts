import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({ isHidden: z.boolean().exactOptional(), isDisabled: z.boolean().exactOptional() }),
    )
    .output(z.array(UserDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        body: UserDtoSchema.meta({ description: 'Class UserDto.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(z.object({ userId: z.uuid() }))
    .output(UserDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure.input(z.object({ userId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersUserIdPolicy: t.procedure
    .input(z.object({ userId: z.uuid(), body: UserPolicySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAuthenticateByName: t.procedure
    .input(
      AuthenticateUserByNameSchema.meta({
        description: 'The authenticate user by name request body.',
      }),
    )
    .output(AuthenticationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersAuthenticateWithQuickConnect: t.procedure
    .input(QuickConnectDtoSchema.meta({ description: 'The quick connect request body.' }))
    .output(AuthenticationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersConfiguration: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        body: UserConfigurationSchema.meta({ description: 'Class UserConfiguration.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersForgotPassword: t.procedure
    .input(ForgotPasswordDtoSchema.meta({ description: 'Forgot Password request body DTO.' }))
    .output(ForgotPasswordResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersForgotPasswordPin: t.procedure
    .input(
      ForgotPasswordPinDtoSchema.meta({
        description: 'Forgot Password Pin enter request body DTO.',
      }),
    )
    .output(PinRedeemResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure.output(UserDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersNew: t.procedure
    .input(CreateUserByNameSchema.meta({ description: 'The create user by name request body.' }))
    .output(UserDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersPassword: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        body: UpdateUserPasswordSchema.meta({
          description: 'The update user password request body.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersPublic: t.procedure.output(z.array(UserDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
