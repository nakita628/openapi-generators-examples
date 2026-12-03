import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListEnvironmentTemplateVersionsOutputSchema,
  ResourceNameSchema,
  TemplateVersionPartSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720ListEnvironmentTemplateVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListEnvironmentTemplateVersions',
    description: 'List major or minor versions of an environment template with detail data.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      majorVersion: z
        .intersection(
          TemplateVersionPartSchema,
          z
            .any()
            .meta({
              description:
                '<p>To view a list of minor of versions under a major version of an environment template, include <code>major Version</code>.</p> <p>To view a list of major versions of an environment template, <i>exclude</i> <code>major Version</code>.</p>',
            }),
        )
        .exactOptional(),
      templateName: z.intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the environment template.' }),
      ),
    }),
  )
  .output(ListEnvironmentTemplateVersionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
