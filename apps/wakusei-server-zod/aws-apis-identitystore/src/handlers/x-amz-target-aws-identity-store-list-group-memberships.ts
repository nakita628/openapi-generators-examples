import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IdentityStoreIdSchema,
  ListGroupMembershipsResponseSchema,
  ResourceIdSchema,
} from '../components'

export const postXAmzTargetAWSIdentityStoreListGroupMemberships = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.ListGroupMemberships',
    description:
      'For the specified group in the specified identity store, returns the list of all <code>GroupMembership</code> objects and returns results in paginated form.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      IdentityStoreId: z.intersection(
        IdentityStoreIdSchema,
        z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
      ),
      GroupId: z.intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The identifier for a group in the identity store.' }),
      ),
    }),
  )
  .output(ListGroupMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
