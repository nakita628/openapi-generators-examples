import { os } from '@orpc/server'
import { ListUserProfilesRequestSchema, ListUserProfilesResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419ListUserProfiles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.ListUserProfiles',
    description: 'Lists all the user profiles configured for your AWS account in AWS CodeStar.',
    successDescription: 'Success',
  })
  .input(ListUserProfilesRequestSchema)
  .output(ListUserProfilesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
