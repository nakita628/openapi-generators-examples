import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListEndpointsByPlatformApplicationRouter = t.router({
  getActionListEndpointsByPlatformApplication: t.procedure
    .input(
      v.object({
        PlatformApplicationArn: v.string(),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListEndpointsByPlatformApplication'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListEndpointsByPlatformApplication: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListEndpointsByPlatformApplication'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
