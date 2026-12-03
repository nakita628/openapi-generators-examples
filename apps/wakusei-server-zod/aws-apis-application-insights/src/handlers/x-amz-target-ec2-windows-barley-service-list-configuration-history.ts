import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConfigurationEventStatusSchema,
  EndTimeSchema,
  ListConfigurationHistoryResponseSchema,
  ResourceGroupNameSchema,
  StartTimeSchema,
} from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceListConfigurationHistory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory',
    description:
      '<p> Lists the INFO, WARN, and ERROR events for periodic configuration updates performed by Application Insights. Examples of events represented are: </p> <ul> <li> <p>INFO: creating a new alarm or updating an alarm threshold.</p> </li> <li> <p>WARN: alarm not created due to insufficient data points used to predict thresholds.</p> </li> <li> <p>ERROR: alarm not created due to permission errors or exceeding quotas. </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceGroupName: z
        .intersection(
          ResourceGroupNameSchema,
          z.any().meta({ description: 'Resource group to which the application belongs. ' }),
        )
        .exactOptional(),
      StartTime: z
        .intersection(
          StartTimeSchema,
          z.any().meta({ description: 'The start time of the event. ' }),
        )
        .exactOptional(),
      EndTime: z
        .intersection(EndTimeSchema, z.any().meta({ description: 'The end time of the event.' }))
        .exactOptional(),
      EventStatus: z
        .intersection(
          ConfigurationEventStatusSchema,
          z
            .any()
            .meta({
              description:
                'The status of the configuration update event. Possible values include INFO, WARN, and ERROR.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListConfigurationHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
