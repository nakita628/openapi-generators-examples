import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ChangePasswordModelPostSchema,
  UserModelGetSchema,
  UserModelPostSchema,
  UserRoleModelPatchSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserModelGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserModelPostSchema))
    .output(Schema.toStandardSchemaV1(UserModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure.output(Schema.toStandardSchemaV1(UserModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersMeChangePassword: t.procedure
    .input(Schema.toStandardSchemaV1(ChangePasswordModelPostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          roles: Schema.optionalKey(
            Schema.Array(UserRoleModelPatchSchema).annotate({ description: 'the user roles' }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: 'the user username' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
