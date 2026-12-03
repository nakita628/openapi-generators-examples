import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListResourcesInProtectionGroupResponseSchema,
  ProtectionGroupIdSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616ListResourcesInProtectionGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.ListResourcesInProtectionGroup',
    description: 'Retrieves the resources that are included in the protection group. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ProtectionGroupId: type(ProtectionGroupIdSchema).and(
        type('unknown').describe(
          'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
        ),
      ),
    }),
  )
  .output(ListResourcesInProtectionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
