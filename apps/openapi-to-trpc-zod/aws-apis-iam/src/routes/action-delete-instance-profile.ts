import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteInstanceProfileRouter = t.router({
  getActionDeleteInstanceProfile: t.procedure
    .input(
      z.object({
        InstanceProfileName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        Action: z.literal('DeleteInstanceProfile'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteInstanceProfile: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteInstanceProfile'), Version: z.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
