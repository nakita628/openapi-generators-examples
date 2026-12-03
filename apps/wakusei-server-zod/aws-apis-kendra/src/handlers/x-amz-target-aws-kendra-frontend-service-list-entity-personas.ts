import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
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
  .output(ListEntityPersonasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
