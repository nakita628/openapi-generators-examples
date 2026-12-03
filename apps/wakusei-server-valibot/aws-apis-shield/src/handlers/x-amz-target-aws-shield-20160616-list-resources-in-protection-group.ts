import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ProtectionGroupId: v.intersect([
        ProtectionGroupIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
          ),
        ),
      ]),
    }),
  )
  .output(ListResourcesInProtectionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
