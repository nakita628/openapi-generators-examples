import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListServiceTemplateVersionsOutputSchema,
  ResourceNameSchema,
  TemplateVersionPartSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720ListServiceTemplateVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListServiceTemplateVersions',
    description: 'List major or minor versions of a service template with detail data.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'majorVersion?': type(TemplateVersionPartSchema).and(
        type('unknown').describe(
          '<p>To view a list of minor of versions under a major version of a service template, include <code>major Version</code>.</p> <p>To view a list of major versions of a service template, <i>exclude</i> <code>major Version</code>.</p>',
        ),
      ),
      templateName: type(ResourceNameSchema).and(
        type('unknown').describe('The name of the service template.'),
      ),
    }),
  )
  .output(ListServiceTemplateVersionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
