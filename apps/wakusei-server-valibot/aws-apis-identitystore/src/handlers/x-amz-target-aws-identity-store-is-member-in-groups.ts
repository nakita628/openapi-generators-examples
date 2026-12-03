import { os } from '@orpc/server'
import { IsMemberInGroupsRequestSchema, IsMemberInGroupsResponseSchema } from '../components'

export const postXAmzTargetAWSIdentityStoreIsMemberInGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.IsMemberInGroups',
    description:
      "Checks the user's membership in all requested groups and returns if the member exists in all queried groups.",
    successDescription: 'Success',
  })
  .input(IsMemberInGroupsRequestSchema)
  .output(IsMemberInGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
