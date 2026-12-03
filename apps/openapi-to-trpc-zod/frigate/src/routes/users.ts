import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AppPostUsersBodySchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsers: t.procedure
    .input(AppPostUsersBodySchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUsernamePassword: t.procedure
    .input(
      z.object({
        username: z.string(),
        password: z.string(),
        old_password: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUsernameRole: t.procedure
    .input(z.object({ username: z.string(), role: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
