import { os } from '@orpc/server'
import { type } from 'arktype'
import { ExperienceIdSchema, IndexIdSchema, ListEntityPersonasResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListEntityPersonas = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas',
    description:
      'Lists specific permissions of users and groups with access to your Amazon Kendra experience.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Id: type(ExperienceIdSchema).and(
        type('unknown').describe('The identifier of your Amazon Kendra experience.'),
      ),
      IndexId: type(IndexIdSchema).and(
        type('unknown').describe('The identifier of the index for your Amazon Kendra experience.'),
      ),
    }),
  )
  .output(ListEntityPersonasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
