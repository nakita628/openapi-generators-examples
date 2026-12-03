import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionCreatePlatformEndpointRouter = t.router({
  getActionCreatePlatformEndpoint: t.procedure
    .input(
      v.object({
        PlatformApplicationArn: v.string(),
        Token: v.string(),
        CustomUserData: v.optional(v.string()),
        Attributes: v.optional(v.record(v.string(), StringSchema)),
        Action: v.literal('CreatePlatformEndpoint'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePlatformEndpoint: t.procedure
    .input(
      v.object({ Action: v.literal('CreatePlatformEndpoint'), Version: v.literal('2010-03-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
