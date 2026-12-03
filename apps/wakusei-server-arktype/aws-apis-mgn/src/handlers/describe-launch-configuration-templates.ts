import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'launchConfigurationTemplateIDs?': type(type(LaunchConfigurationTemplateIDSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
        ),
    }),
  )
  .output(DescribeLaunchConfigurationTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
