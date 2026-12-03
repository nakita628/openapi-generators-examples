import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateDistributionConfigurationResponseSchema,
  DistributionSchema,
  TagValueSchema,
} from '../components'

export const putCreateDistributionConfiguration = os
  .route({
    method: 'PUT',
    path: '/CreateDistributionConfiguration',
    description:
      'Creates a new distribution configuration. Distribution configurations define and configure the outputs of your pipeline.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z
        .string()
        .regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
        .meta({ description: 'The name of the distribution configuration.' }),
      description: z
        .string()
        .min(1)
        .max(1024)
        .meta({ description: 'The description of the distribution configuration.' })
        .exactOptional(),
      distributions: z
        .array(DistributionSchema)
        .meta({ description: 'The distributions of the distribution configuration.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'The tags of the distribution configuration.' })
        .exactOptional(),
      clientToken: z
        .string()
        .min(1)
        .max(36)
        .meta({ description: 'The idempotency token of the distribution configuration.' }),
    }),
  )
  .output(CreateDistributionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
