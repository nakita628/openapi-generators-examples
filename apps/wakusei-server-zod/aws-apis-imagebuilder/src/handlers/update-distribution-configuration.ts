import { os } from '@orpc/server'
import * as z from 'zod'
import { DistributionSchema, UpdateDistributionConfigurationResponseSchema } from '../components'

export const putUpdateDistributionConfiguration = os
  .route({
    method: 'PUT',
    path: '/UpdateDistributionConfiguration',
    description:
      'Updates a new distribution configuration. Distribution configurations define and configure the outputs of your pipeline.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      distributionConfigurationArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        )
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
        }),
      description: z
        .string()
        .min(1)
        .max(1024)
        .meta({ description: 'The description of the distribution configuration.' })
        .exactOptional(),
      distributions: z
        .array(DistributionSchema)
        .meta({ description: 'The distributions of the distribution configuration.' }),
      clientToken: z
        .string()
        .min(1)
        .max(36)
        .meta({ description: 'The idempotency token of the distribution configuration.' }),
    }),
  )
  .output(UpdateDistributionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
