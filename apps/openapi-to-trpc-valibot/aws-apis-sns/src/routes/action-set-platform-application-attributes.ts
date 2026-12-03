import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionSetPlatformApplicationAttributesRouter = t.router({
  getActionSetPlatformApplicationAttributes: t.procedure
    .input(
      v.object({
        PlatformApplicationArn: v.string(),
        Attributes: v.record(v.string(), StringSchema),
        Action: v.literal('SetPlatformApplicationAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetPlatformApplicationAttributes: t.procedure
    .input(
      v.object({
        Action: v.literal('SetPlatformApplicationAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
