import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      RotationId: z.intersection(
        SsmContactsArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the rotation to retrieve information about.',
          }),
      ),
      StartTime: z.intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time for the beginning of a time range for listing overrides.',
          }),
      ),
      EndTime: z.intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'The date and time for the end of a time range for listing overrides.',
          }),
      ),
    }),
  )
  .output(ListRotationOverridesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
