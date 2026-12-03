import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListEndpointsByPlatformApplicationRouter = t.router({
  getActionListEndpointsByPlatformApplication: t.procedure
    .input(
      z.object({
        PlatformApplicationArn: z.string(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListEndpointsByPlatformApplication'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListEndpointsByPlatformApplication: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListEndpointsByPlatformApplication'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
