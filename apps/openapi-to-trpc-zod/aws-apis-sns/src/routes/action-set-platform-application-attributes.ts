import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionSetPlatformApplicationAttributesRouter = t.router({
  getActionSetPlatformApplicationAttributes: t.procedure
    .input(
      z.object({
        PlatformApplicationArn: z.string(),
        Attributes: z.record(z.string(), StringSchema),
        Action: z.literal('SetPlatformApplicationAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetPlatformApplicationAttributes: t.procedure
    .input(
      z.object({
        Action: z.literal('SetPlatformApplicationAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
