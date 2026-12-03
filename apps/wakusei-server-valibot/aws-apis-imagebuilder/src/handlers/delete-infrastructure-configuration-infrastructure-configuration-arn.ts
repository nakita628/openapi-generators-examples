import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteInfrastructureConfigurationResponseSchema } from '../components'

export const deleteDeleteInfrastructureConfigurationInfrastructureConfigurationArn = os
  .route({
    method: 'DELETE',
    path: '/DeleteInfrastructureConfiguration#infrastructureConfigurationArn',
    description: 'Deletes an infrastructure configuration.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      infrastructureConfigurationArn: v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
        ),
      ),
    }),
  )
  .output(DeleteInfrastructureConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
