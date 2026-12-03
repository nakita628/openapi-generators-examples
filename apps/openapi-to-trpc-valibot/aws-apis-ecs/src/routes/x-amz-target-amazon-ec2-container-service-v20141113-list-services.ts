import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          cluster: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListServices</code> results. If you do not specify a cluster, the default cluster is assumed.',
              ),
            ),
          ]),
          launchType: v.intersect([
            LaunchTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The launch type to use when filtering the <code>ListServices</code> results.',
              ),
            ),
          ]),
          schedulingStrategy: v.intersect([
            SchedulingStrategySchema,
            v.pipe(
              v.any(),
              v.description(
                'The scheduling strategy to use when filtering the <code>ListServices</code> results.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
