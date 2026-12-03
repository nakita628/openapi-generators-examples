import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdRole: t.procedure
    .input(
      v.object({
        userId: v.string(),
        role: v.optional(
          v.pipe(
            v.picklist([
              'owner',
              'member',
              'admin',
              'it-admin',
              'network-admin',
              'billing-admin',
              'auditor',
            ]),
            v.description(
              'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
            ),
            v.metadata({ examples: ['member'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdApprove: t.procedure.input(v.object({ userId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersUserIdSuspend: t.procedure.input(v.object({ userId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersUserIdRestore: t.procedure.input(v.object({ userId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersUserIdDelete: t.procedure.input(v.object({ userId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
