import { os } from '@orpc/server'
import { GetDatabaseInputSchema, GetDatabaseOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaGetDatabase = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetDatabase',
    description: 'Returns a database object for the specified database and data catalog.',
    successDescription: 'Success',
  })
  .input(GetDatabaseInputSchema)
  .output(GetDatabaseOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
