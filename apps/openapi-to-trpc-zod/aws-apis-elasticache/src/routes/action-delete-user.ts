import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteUserRouter = t.router({
  getActionDeleteUser: t.procedure
    .input(
      z.object({
        UserId: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .min(1),
        Action: z.literal('DeleteUser'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteUser: t.procedure
    .input(z.object({ Action: z.literal('DeleteUser'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
