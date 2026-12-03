import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IdResponseSchema,
  UserCreateSchema,
  UserListResponseSchema,
  UserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          'filter[username]': Schema.optionalKey(Schema.String),
          'filter[email]': Schema.optionalKey(Schema.String),
          'filter[user_group]': Schema.optionalKey(Schema.String),
          'filter[enabled]': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserCreateSchema))
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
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
  patchUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isUUID()),
          partid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          email: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name (users.full_name)' }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          firstname: Schema.optionalKey(Schema.String),
          lastname: Schema.optionalKey(Schema.String),
          department: Schema.optionalKey(Schema.String),
          user_group: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
