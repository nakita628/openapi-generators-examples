import { os } from '@orpc/server'
import * as v from 'valibot'
import { EnvironmentTemplateFilterListSchema, ListEnvironmentsOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironments',
    description: 'List environments with detail data summaries.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      environmentTemplates: v.optional(
        v.intersect([
          EnvironmentTemplateFilterListSchema,
          v.pipe(v.any(), v.description('An array of the versions of the environment template.')),
        ]),
      ),
    }),
  )
  .output(ListEnvironmentsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
