import { os } from '@orpc/server'
import { DeleteExperienceRequestSchema, DeleteExperienceResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDeleteExperience = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DeleteExperience',
    description:
      'Deletes your Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
    successDescription: 'Success',
  })
  .input(DeleteExperienceRequestSchema)
  .output(DeleteExperienceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
