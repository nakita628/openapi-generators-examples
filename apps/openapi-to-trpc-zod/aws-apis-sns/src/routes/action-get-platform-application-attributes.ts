import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetPlatformApplicationAttributesRouter = t.router({
  getActionGetPlatformApplicationAttributes: t.procedure
    .input(
      z.object({
        PlatformApplicationArn: z.string(),
        Action: z.literal('GetPlatformApplicationAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetPlatformApplicationAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('GetPlatformApplicationAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
