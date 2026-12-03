import { os } from '@orpc/server'
import * as z from 'zod'
import { EnvironmentTemplateFilterListSchema, ListEnvironmentsOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironments',
    description: 'List environments with detail data summaries.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      environmentTemplates: z
        .intersection(
          EnvironmentTemplateFilterListSchema,
          z.any().meta({ description: 'An array of the versions of the environment template.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListEnvironmentsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
