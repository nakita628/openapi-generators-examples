import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetPlatformApplicationAttributesRouter = t.router({
  getActionGetPlatformApplicationAttributes: t.procedure
    .input(
      v.object({
        PlatformApplicationArn: v.string(),
        Action: v.literal('GetPlatformApplicationAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetPlatformApplicationAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('GetPlatformApplicationAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
