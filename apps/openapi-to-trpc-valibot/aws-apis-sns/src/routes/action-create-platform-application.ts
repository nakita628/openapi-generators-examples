import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionCreatePlatformApplicationRouter = t.router({
  getActionCreatePlatformApplication: t.procedure
    .input(
      v.object({
        Name: v.string(),
        Platform: v.string(),
        Attributes: v.record(v.string(), StringSchema),
        Action: v.literal('CreatePlatformApplication'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePlatformApplication: t.procedure
    .input(
      v.object({
        Action: v.literal('CreatePlatformApplication'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
