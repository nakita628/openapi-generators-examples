import { os } from '@orpc/server'
import { type } from 'arktype'
import { EnvironmentTemplateFilterListSchema, ListEnvironmentsOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironments',
    description: 'List environments with detail data summaries.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'environmentTemplates?': type(EnvironmentTemplateFilterListSchema).and(
        type('unknown').describe('An array of the versions of the environment template.'),
      ),
    }),
  )
  .output(ListEnvironmentsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
