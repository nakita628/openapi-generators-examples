import { os } from '@orpc/server'
import { ReloadTablesMessageSchema, ReloadTablesResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101ReloadTables = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.ReloadTables',
    description:
      '<p>Reloads the target database table with the source data. </p> <p>You can only use this operation with a task in the <code>RUNNING</code> state, otherwise the service will throw an <code>InvalidResourceStateFault</code> exception.</p>',
    successDescription: 'Success',
  })
  .input(ReloadTablesMessageSchema)
  .output(ReloadTablesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
