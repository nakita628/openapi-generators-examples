import { os } from '@orpc/server'
import {
  StartRelationalDatabaseRequestSchema,
  StartRelationalDatabaseResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128StartRelationalDatabase = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase',
    description:
      '<p>Starts a specific database from a stopped state in Amazon Lightsail. To restart a database, use the <code>reboot relational database</code> operation.</p> <p>The <code>start relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(StartRelationalDatabaseRequestSchema)
  .output(StartRelationalDatabaseResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
