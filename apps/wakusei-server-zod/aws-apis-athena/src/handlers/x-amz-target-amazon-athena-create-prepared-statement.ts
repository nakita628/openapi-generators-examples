import { os } from '@orpc/server'
import {
  CreatePreparedStatementInputSchema,
  CreatePreparedStatementOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaCreatePreparedStatement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.CreatePreparedStatement',
    description: 'Creates a prepared statement for use with SQL queries in Athena.',
    successDescription: 'Success',
  })
  .input(CreatePreparedStatementInputSchema)
  .output(CreatePreparedStatementOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
