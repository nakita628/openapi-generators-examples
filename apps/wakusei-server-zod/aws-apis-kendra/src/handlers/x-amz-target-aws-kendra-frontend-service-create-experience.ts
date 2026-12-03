import { os } from '@orpc/server'
import { CreateExperienceRequestSchema, CreateExperienceResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceCreateExperience = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.CreateExperience',
    description:
      'Creates an Amazon Kendra experience such as a search application. For more information on creating a search application experience, including using the Python and Java SDKs, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
    successDescription: 'Success',
  })
  .input(CreateExperienceRequestSchema)
  .output(CreateExperienceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
