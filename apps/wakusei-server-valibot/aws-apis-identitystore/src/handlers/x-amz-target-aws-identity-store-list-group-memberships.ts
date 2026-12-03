import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      IdentityStoreId: v.intersect([
        IdentityStoreIdSchema,
        v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
      ]),
      GroupId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
      ]),
    }),
  )
  .output(ListGroupMembershipsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
