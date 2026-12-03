import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DateTimeSchema,
  ListRotationOverridesResultSchema,
  SsmContactsArnSchema,
} from '../components'

export const postXAmzTargetSSMContactsListRotationOverrides = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListRotationOverrides',
    description: 'Retrieves a list of overrides currently specified for an on-call rotation.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      RotationId: type(SsmContactsArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the rotation to retrieve information about.',
        ),
      ),
      StartTime: type(DateTimeSchema).and(
        type('unknown').describe(
          'The date and time for the beginning of a time range for listing overrides.',
        ),
      ),
      EndTime: type(DateTimeSchema).and(
        type('unknown').describe(
          'The date and time for the end of a time range for listing overrides.',
        ),
      ),
    }),
  )
  .output(ListRotationOverridesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
