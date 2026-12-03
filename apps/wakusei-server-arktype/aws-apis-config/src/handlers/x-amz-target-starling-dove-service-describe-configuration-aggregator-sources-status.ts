import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
        type('unknown').describe('The name of the configuration aggregator.'),
      ),
      'UpdateStatus?': type(AggregatedSourceStatusTypeListSchema).and(
        type('unknown').describe(
          '<p>Filters the status type.</p> <ul> <li> <p>Valid value FAILED indicates errors while moving data.</p> </li> <li> <p>Valid value SUCCEEDED indicates the data was successfully moved.</p> </li> <li> <p>Valid value OUTDATED indicates the data is not the most recent.</p> </li> </ul>',
        ),
      ),
    }),
  )
  .output(DescribeConfigurationAggregatorSourcesStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
