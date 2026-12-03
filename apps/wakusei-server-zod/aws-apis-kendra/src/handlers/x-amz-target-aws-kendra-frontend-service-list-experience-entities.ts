import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ExperienceIdSchema,
  IndexIdSchema,
  ListExperienceEntitiesResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListExperienceEntities = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities',
    description:
      'Lists users or groups in your IAM Identity Center identity source that are granted access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      Id: z.intersection(
        ExperienceIdSchema,
        z.any().meta({ description: 'The identifier of your Amazon Kendra experience.' }),
      ),
      IndexId: z.intersection(
        IndexIdSchema,
        z
          .any()
          .meta({ description: 'The identifier of the index for your Amazon Kendra experience.' }),
      ),
    }),
  )
  .output(ListExperienceEntitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
