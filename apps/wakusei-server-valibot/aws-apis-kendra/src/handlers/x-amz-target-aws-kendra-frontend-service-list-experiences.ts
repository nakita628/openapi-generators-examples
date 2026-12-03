import { os } from '@orpc/server'
import * as v from 'valibot'
import { IndexIdSchema, ListExperiencesResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListExperiences = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListExperiences',
    description:
      'Lists one or more Amazon Kendra experiences. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the index for your Amazon Kendra experience.'),
        ),
      ]),
    }),
  )
  .output(ListExperiencesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
