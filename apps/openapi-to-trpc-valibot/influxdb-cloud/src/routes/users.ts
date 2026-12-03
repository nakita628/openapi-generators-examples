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
    .input(v.partial(v.object({ name: v.string(), id: v.string() })))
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
        id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        name: v.string(),
        status: v.pipe(
          v.optional(v.picklist(['active', 'inactive']), 'active'),
          v.description('If inactive the user is inactive.'),
        ),
        role: v.optional(v.picklist(['owner', 'member'])),
        org_id: v.optional(v.string()),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
