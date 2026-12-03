import { os } from '@orpc/server'
import { DescribeExperienceRequestSchema, DescribeExperienceResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDescribeExperience = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DescribeExperience',
    description:
      'Gets information about your Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
    successDescription: 'Success',
  })
  .input(DescribeExperienceRequestSchema)
  .output(DescribeExperienceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
