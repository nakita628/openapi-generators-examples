import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteDistributionConfigurationResponseSchema } from '../components'

export const deleteDeleteDistributionConfigurationDistributionConfigurationArn = os
  .route({
    method: 'DELETE',
    path: '/DeleteDistributionConfiguration#distributionConfigurationArn',
    description: 'Deletes a distribution configuration.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      distributionConfigurationArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        ),
    }),
  )
  .output(DeleteDistributionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
