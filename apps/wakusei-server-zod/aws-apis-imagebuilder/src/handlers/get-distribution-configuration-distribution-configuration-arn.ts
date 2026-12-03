import { os } from '@orpc/server'
import * as z from 'zod'
import { GetDistributionConfigurationResponseSchema } from '../components'

export const getGetDistributionConfigurationDistributionConfigurationArn = os
  .route({
    method: 'GET',
    path: '/GetDistributionConfiguration#distributionConfigurationArn',
    description: 'Gets a distribution configuration.',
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
  .output(GetDistributionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
