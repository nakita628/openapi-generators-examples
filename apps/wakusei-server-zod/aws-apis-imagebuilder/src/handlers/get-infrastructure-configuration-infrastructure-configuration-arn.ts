import { os } from '@orpc/server'
import * as z from 'zod'
import { GetInfrastructureConfigurationResponseSchema } from '../components'

export const getGetInfrastructureConfigurationInfrastructureConfigurationArn = os
  .route({
    method: 'GET',
    path: '/GetInfrastructureConfiguration#infrastructureConfigurationArn',
    description: 'Gets an infrastructure configuration.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      infrastructureConfigurationArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        ),
    }),
  )
  .output(GetInfrastructureConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
