import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      IdentityStoreId: type(IdentityStoreIdSchema).and(
        type('unknown').describe('The globally unique identifier for the identity store.'),
      ),
      GroupId: type(ResourceIdSchema).and(
        type('unknown').describe('The identifier for a group in the identity store.'),
      ),
    }),
  )
  .output(ListGroupMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
