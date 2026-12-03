import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      'ConfigurationAggregatorNames?': type(ConfigurationAggregatorNameListSchema).and(
        type('unknown').describe('The name of the configuration aggregators.'),
      ),
    }),
  )
  .output(DescribeConfigurationAggregatorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
