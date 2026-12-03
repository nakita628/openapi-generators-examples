import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateAccessKeyRouter = t.router({
  getActionCreateAccessKey: t.procedure
    .input(
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        Action: z.literal('CreateAccessKey'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateAccessKey: t.procedure
    .input(z.object({ Action: z.literal('CreateAccessKey'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
