import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeLaunchConfigurationTemplatesResponseSchema,
  LaunchConfigurationTemplateIDSchema,
} from '../components'

export const postDescribeLaunchConfigurationTemplates = os
  .route({
    method: 'POST',
    path: '/DescribeLaunchConfigurationTemplates',
    description:
      'Lists all Launch Configuration Templates, filtered by Launch Configuration Template IDs',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      launchConfigurationTemplateIDs: v.optional(
        v.pipe(
          v.pipe(v.array(LaunchConfigurationTemplateIDSchema), v.minLength(0), v.maxLength(200)),
          v.description(
            'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
          ),
        ),
      ),
    }),
  )
  .output(DescribeLaunchConfigurationTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
