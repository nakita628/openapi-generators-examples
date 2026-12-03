import { os } from '@orpc/server'
import {
  UpdatePreparedStatementInputSchema,
  UpdatePreparedStatementOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaUpdatePreparedStatement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.UpdatePreparedStatement',
    description: 'Updates a prepared statement.',
    successDescription: 'Success',
  })
  .input(UpdatePreparedStatementInputSchema)
  .output(UpdatePreparedStatementOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
