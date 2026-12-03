import { os } from '@orpc/server'
import { type } from 'arktype'
import { IncidentIdSchema, ListEngagementsResultSchema, TimeRangeSchema } from '../components'

export const postXAmzTargetSSMContactsListEngagements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListEngagements',
    description: 'Lists all engagements that have happened in an incident.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'IncidentId?': type(IncidentIdSchema).and(
        type('unknown').describe(
          "The Amazon Resource Name (ARN) of the incident you're listing engagements for.",
        ),
      ),
      'TimeRangeValue?': type(TimeRangeSchema).and(
        type('unknown').describe('The time range to lists engagements for an incident.'),
      ),
    }),
  )
  .output(ListEngagementsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
