import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteDistributionConfigurationResponseSchema } from '../components'

export const deleteDeleteDistributionConfigurationDistributionConfigurationArn = os
  .route({
    method: 'DELETE',
    path: '/DeleteDistributionConfiguration#distributionConfigurationArn',
    description: 'Deletes a distribution configuration.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      distributionConfigurationArn: v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
        ),
      ),
    }),
  )
  .output(DeleteDistributionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
