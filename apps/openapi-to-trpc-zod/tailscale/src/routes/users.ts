import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdRole: t.procedure
    .input(
      z.object({
        userId: z.string(),
        role: z
          .enum([
            'owner',
            'member',
            'admin',
            'it-admin',
            'network-admin',
            'billing-admin',
            'auditor',
          ])
          .meta({
            description:
              'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
            examples: ['member'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdApprove: t.procedure.input(z.object({ userId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersUserIdSuspend: t.procedure.input(z.object({ userId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersUserIdRestore: t.procedure.input(z.object({ userId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersUserIdDelete: t.procedure.input(z.object({ userId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
