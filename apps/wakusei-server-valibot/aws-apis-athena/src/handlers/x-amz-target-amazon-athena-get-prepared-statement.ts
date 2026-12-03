import { os } from '@orpc/server'
import { GetPreparedStatementInputSchema, GetPreparedStatementOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaGetPreparedStatement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetPreparedStatement',
    description:
      'Retrieves the prepared statement with the specified name from the specified workgroup.',
    successDescription: 'Success',
  })
  .input(GetPreparedStatementInputSchema)
  .output(GetPreparedStatementOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
