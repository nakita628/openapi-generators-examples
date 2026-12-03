import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, TrafficMirrorSessionIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTrafficMirrorSessionsRouter = t.router({
  getActionDescribeTrafficMirrorSessions: t.procedure
    .input(
      z.object({
        TrafficMirrorSessionId: z
          .array(z.intersection(TrafficMirrorSessionIdSchema, z.any()))
          .exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        MaxResults: z.int().min(5).max(1000).exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeTrafficMirrorSessions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTrafficMirrorSessions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeTrafficMirrorSessions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
