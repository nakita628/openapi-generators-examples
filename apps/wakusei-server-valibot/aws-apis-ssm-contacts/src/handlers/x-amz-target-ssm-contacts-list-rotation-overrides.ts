import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      RotationId: v.intersect([
        SsmContactsArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the rotation to retrieve information about.',
          ),
        ),
      ]),
      StartTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time for the beginning of a time range for listing overrides.',
          ),
        ),
      ]),
      EndTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The date and time for the end of a time range for listing overrides.'),
        ),
      ]),
    }),
  )
  .output(ListRotationOverridesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
