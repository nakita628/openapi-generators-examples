import { os } from '@orpc/server'
import {
  AssociateEntitiesToExperienceRequestSchema,
  AssociateEntitiesToExperienceResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperience = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience',
    description:
      'Grants users or groups in your IAM Identity Center identity source access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
    successDescription: 'Success',
  })
  .input(AssociateEntitiesToExperienceRequestSchema)
  .output(AssociateEntitiesToExperienceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
