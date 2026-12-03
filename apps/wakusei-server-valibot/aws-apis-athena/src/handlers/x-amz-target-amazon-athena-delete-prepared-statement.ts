import { os } from '@orpc/server'
import {
  DeletePreparedStatementInputSchema,
  DeletePreparedStatementOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaDeletePreparedStatement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.DeletePreparedStatement',
    description:
      'Deletes the prepared statement with the specified name from the specified workgroup.',
    successDescription: 'Success',
  })
  .input(DeletePreparedStatementInputSchema)
  .output(DeletePreparedStatementOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
