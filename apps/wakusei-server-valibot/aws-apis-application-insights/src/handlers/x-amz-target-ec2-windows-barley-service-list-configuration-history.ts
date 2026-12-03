import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceGroupName: v.optional(
        v.intersect([
          ResourceGroupNameSchema,
          v.pipe(v.any(), v.description('Resource group to which the application belongs. ')),
        ]),
      ),
      StartTime: v.optional(
        v.intersect([
          StartTimeSchema,
          v.pipe(v.any(), v.description('The start time of the event. ')),
        ]),
      ),
      EndTime: v.optional(
        v.intersect([EndTimeSchema, v.pipe(v.any(), v.description('The end time of the event.'))]),
      ),
      EventStatus: v.optional(
        v.intersect([
          ConfigurationEventStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the configuration update event. Possible values include INFO, WARN, and ERROR.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListConfigurationHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
