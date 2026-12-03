import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ConfigurationAggregatorNames: v.optional(
        v.intersect([
          ConfigurationAggregatorNameListSchema,
          v.pipe(v.any(), v.description('The name of the configuration aggregators.')),
        ]),
      ),
    }),
  )
  .output(DescribeConfigurationAggregatorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
