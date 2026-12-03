import { os } from '@orpc/server'
import { UpdateDatabaseRequestSchema, UpdateDatabaseResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101UpdateDatabase = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.UpdateDatabase',
    description:
      '<p> Modifies the KMS key for an existing database. While updating the database, you must specify the database name and the identifier of the new KMS key to be used (<code>KmsKeyId</code>). If there are any concurrent <code>UpdateDatabase</code> requests, first writer wins. </p> <p>See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.update-db.html">code sample</a> for details.</p>',
    successDescription: 'Success',
  })
  .input(UpdateDatabaseRequestSchema)
  .output(UpdateDatabaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
