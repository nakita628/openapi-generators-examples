import { os } from '@orpc/server'
import {
  CreateRelationalDatabaseSnapshotRequestSchema,
  CreateRelationalDatabaseSnapshotResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot',
    description:
      '<p>Creates a snapshot of your database in Amazon Lightsail. You can use snapshots for backups, to make copies of a database, and to save data before deleting a database.</p> <p>The <code>create relational database snapshot</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateRelationalDatabaseSnapshotRequestSchema)
  .output(CreateRelationalDatabaseSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
