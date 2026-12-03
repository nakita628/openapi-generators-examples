import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Id: v.intersect([
        ExperienceIdSchema,
        v.pipe(v.any(), v.description('The identifier of your Amazon Kendra experience.')),
      ]),
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the index for your Amazon Kendra experience.'),
        ),
      ]),
    }),
  )
  .output(ListEntityPersonasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
