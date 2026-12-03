import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConfigurationAggregatorNameListSchema,
  DescribeConfigurationAggregatorsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregators: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          ConfigurationAggregatorNames: v.intersect([
            ConfigurationAggregatorNameListSchema,
            v.pipe(v.any(), v.description('The name of the configuration aggregators.')),
          ]),
        }),
      ),
    )
    .output(DescribeConfigurationAggregatorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
