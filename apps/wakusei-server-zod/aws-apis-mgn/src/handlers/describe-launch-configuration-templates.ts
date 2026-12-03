import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      launchConfigurationTemplateIDs: z
        .array(LaunchConfigurationTemplateIDSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
        })
        .exactOptional(),
    }),
  )
  .output(DescribeLaunchConfigurationTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
