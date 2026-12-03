import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AggregatedSourceStatusTypeListSchema,
  ConfigurationAggregatorNameSchema,
  DescribeConfigurationAggregatorSourcesStatusResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus',
    description:
      'Returns status information for sources within an aggregator. The status includes information about the last time Config verified authorization between the source account and an aggregator account. In case of a failure, the status contains the related error code or message. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ConfigurationAggregatorName: v.intersect([
        ConfigurationAggregatorNameSchema,
        v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
      ]),
      UpdateStatus: v.optional(
        v.intersect([
          AggregatedSourceStatusTypeListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters the status type.</p> <ul> <li> <p>Valid value FAILED indicates errors while moving data.</p> </li> <li> <p>Valid value SUCCEEDED indicates the data was successfully moved.</p> </li> <li> <p>Valid value OUTDATED indicates the data is not the most recent.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeConfigurationAggregatorSourcesStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
