import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      majorVersion: v.optional(
        v.intersect([
          TemplateVersionPartSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>To view a list of minor of versions under a major version of a service template, include <code>major Version</code>.</p> <p>To view a list of major versions of a service template, <i>exclude</i> <code>major Version</code>.</p>',
            ),
          ),
        ]),
      ),
      templateName: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the service template.')),
      ]),
    }),
  )
  .output(ListServiceTemplateVersionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
