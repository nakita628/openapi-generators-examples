import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PartitionInstanceTypeSchema, UIntValueSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateScalingParametersRouter = t.router({
  getActionUpdateScalingParameters: t.procedure
    .input(
      v.object({
        DomainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ),
        ScalingParameters: v.pipe(
          v.partial(
            v.object({
              DesiredInstanceType: v.intersect([
                PartitionInstanceTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The instance type that you want to preconfigure for your domain. For example, <code>search.m1.small</code>.',
                  ),
                ),
              ]),
              DesiredReplicationCount: v.intersect([
                UIntValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The number of replicas you want to preconfigure for each index partition.',
                  ),
                ),
              ]),
              DesiredPartitionCount: v.intersect([
                UIntValueSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The number of partitions you want to preconfigure for your domain. Only valid when you select <code>m2.2xlarge</code> as the desired instance type.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The desired instance type and desired number of replicas of each index partition.',
          ),
        ),
        Action: v.literal('UpdateScalingParameters'),
        Version: v.literal('2013-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateScalingParameters: t.procedure
    .input(
      v.object({ Action: v.literal('UpdateScalingParameters'), Version: v.literal('2013-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
