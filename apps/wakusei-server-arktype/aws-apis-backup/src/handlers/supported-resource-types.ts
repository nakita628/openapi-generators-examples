import { os } from '@orpc/server'
import { GetSupportedResourceTypesOutputSchema } from '../components'

export const getSupportedResourceTypes = os
  .route({
    method: 'GET',
    path: '/supported-resource-types',
    description: 'Returns the Amazon Web Services resource types supported by Backup.',
    successDescription: 'Success',
  })
  .output(GetSupportedResourceTypesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
