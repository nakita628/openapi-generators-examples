import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeletePlatformApplicationRouter = t.router({
  getActionDeletePlatformApplication: t.procedure
    .input(
      z.object({
        PlatformApplicationArn: z.string(),
        Action: z.literal('DeletePlatformApplication'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeletePlatformApplication: t.procedure
    .input(
      z.object({
        Action: z.literal('DeletePlatformApplication'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
