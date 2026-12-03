import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteInfrastructureConfigurationResponseSchema } from '../components'

export const deleteDeleteInfrastructureConfigurationInfrastructureConfigurationArn = os
  .route({
    method: 'DELETE',
    path: '/DeleteInfrastructureConfiguration#infrastructureConfigurationArn',
    description: 'Deletes an infrastructure configuration.',
    successDescription: 'Success',
  })
  .input(
    type({
      infrastructureConfigurationArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
      ),
    }),
  )
  .output(DeleteInfrastructureConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
