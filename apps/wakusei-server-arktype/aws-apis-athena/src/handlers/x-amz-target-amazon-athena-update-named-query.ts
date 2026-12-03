import { os } from '@orpc/server'
import { UpdateNamedQueryInputSchema, UpdateNamedQueryOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaUpdateNamedQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.UpdateNamedQuery',
    description: 'Updates a <a>NamedQuery</a> object. The database or workgroup cannot be updated.',
    successDescription: 'Success',
  })
  .input(UpdateNamedQueryInputSchema)
  .output(UpdateNamedQueryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
