import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'ResourceGroupName?': type(ResourceGroupNameSchema).and(
        type('unknown').describe('Resource group to which the application belongs. '),
      ),
      'StartTime?': type(StartTimeSchema).and(
        type('unknown').describe('The start time of the event. '),
      ),
      'EndTime?': type(EndTimeSchema).and(type('unknown').describe('The end time of the event.')),
      'EventStatus?': type(ConfigurationEventStatusSchema).and(
        type('unknown').describe(
          'The status of the configuration update event. Possible values include INFO, WARN, and ERROR.',
        ),
      ),
    }),
  )
  .output(ListConfigurationHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
