import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConfigurationAggregatorName: z.intersection(
        ConfigurationAggregatorNameSchema,
        z.any().meta({ description: 'The name of the configuration aggregator.' }),
      ),
      UpdateStatus: z
        .intersection(
          AggregatedSourceStatusTypeListSchema,
          z
            .any()
            .meta({
              description:
                '<p>Filters the status type.</p> <ul> <li> <p>Valid value FAILED indicates errors while moving data.</p> </li> <li> <p>Valid value SUCCEEDED indicates the data was successfully moved.</p> </li> <li> <p>Valid value OUTDATED indicates the data is not the most recent.</p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeConfigurationAggregatorSourcesStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
