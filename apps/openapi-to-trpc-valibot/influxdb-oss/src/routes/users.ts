import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserResponseSchema, UserSchema, UsersSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  putUsersUserIDPassword: t.procedure
    .input(v.object({ userID: v.string(), password: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIDPassword: t.procedure
    .input(v.object({ userID: v.string(), password: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsers: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        after: v.optional(v.string()),
        name: v.optional(v.string()),
        id: v.optional(v.string()),
      }),
    )
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(UserSchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserID: t.procedure
    .input(v.object({ userID: v.string() }))
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserID: t.procedure.input(v.object({ userID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUserID: t.procedure
    .input(
      v.object({
        userID: v.string(),
        id: v.optional(
          v.pipe(v.string(), v.description('The user ID.'), v.metadata({ readOnly: true })),
        ),
        name: v.pipe(v.string(), v.description('The user name.')),
        status: v.pipe(
          v.optional(v.picklist(['active', 'inactive']), 'active'),
          v.description('If `inactive`, the user is inactive.\nDefault is `active`.\n'),
        ),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
