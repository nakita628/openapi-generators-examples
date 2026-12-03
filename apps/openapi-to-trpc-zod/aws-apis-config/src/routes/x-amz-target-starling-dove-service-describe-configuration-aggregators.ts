import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConfigurationAggregatorNameListSchema,
  DescribeConfigurationAggregatorsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregators: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ConfigurationAggregatorNames: z
          .intersection(
            ConfigurationAggregatorNameListSchema,
            z.any().meta({ description: 'The name of the configuration aggregators.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeConfigurationAggregatorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
