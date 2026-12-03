import { os } from '@orpc/server'
import {
  DeleteRelationalDatabaseSnapshotRequestSchema,
  DeleteRelationalDatabaseSnapshotResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot',
    description:
      '<p>Deletes a database snapshot in Amazon Lightsail.</p> <p>The <code>delete relational database snapshot</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteRelationalDatabaseSnapshotRequestSchema)
  .output(DeleteRelationalDatabaseSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
