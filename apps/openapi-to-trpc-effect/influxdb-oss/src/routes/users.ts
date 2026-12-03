import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { UserResponseSchema, UserSchema, UsersSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  putUsersUserIDPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, password: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIDPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, password: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          after: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserSchema))
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.String,
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The user ID.', readOnly: true }),
          ),
          name: Schema.String.annotate({ description: 'The user name.' }),
          status: Schema.Literals(['active', 'inactive'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({
              description: 'If `inactive`, the user is inactive.\nDefault is `active`.\n',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
