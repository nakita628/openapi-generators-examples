import { os } from '@orpc/server'
import { GetNamedQueryInputSchema, GetNamedQueryOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaGetNamedQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetNamedQuery',
    description:
      'Returns information about a single query. Requires that you have access to the workgroup in which the query was saved.',
    successDescription: 'Success',
  })
  .input(GetNamedQueryInputSchema)
  .output(GetNamedQueryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
