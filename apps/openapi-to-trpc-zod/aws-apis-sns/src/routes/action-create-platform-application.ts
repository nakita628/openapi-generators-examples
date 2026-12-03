import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionCreatePlatformApplicationRouter = t.router({
  getActionCreatePlatformApplication: t.procedure
    .input(
      z.object({
        Name: z.string(),
        Platform: z.string(),
        Attributes: z.record(z.string(), StringSchema),
        Action: z.literal('CreatePlatformApplication'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePlatformApplication: t.procedure
    .input(
      z.object({
        Action: z.literal('CreatePlatformApplication'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
