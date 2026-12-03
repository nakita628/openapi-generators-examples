import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  LaunchTypeSchema,
  ListServicesResponseSchema,
  SchedulingStrategySchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListServicesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListServices: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        cluster: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListServices</code> results. If you do not specify a cluster, the default cluster is assumed.',
              }),
          )
          .exactOptional(),
        launchType: z
          .intersection(
            LaunchTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The launch type to use when filtering the <code>ListServices</code> results.',
              }),
          )
          .exactOptional(),
        schedulingStrategy: z
          .intersection(
            SchedulingStrategySchema,
            z
              .any()
              .meta({
                description:
                  'The scheduling strategy to use when filtering the <code>ListServices</code> results.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
