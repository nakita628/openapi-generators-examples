import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConfigurationAggregatorNameListSchema,
  DescribeConfigurationAggregatorsResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregators = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators',
    description:
      'Returns the details of one or more configuration aggregators. If the configuration aggregator is not specified, this action returns the details for all the configuration aggregators associated with the account. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
