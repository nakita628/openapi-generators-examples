import { os } from '@orpc/server'
import {
  RebootRelationalDatabaseRequestSchema,
  RebootRelationalDatabaseResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128RebootRelationalDatabase = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase',
    description:
      '<p>Restarts a specific database in Amazon Lightsail.</p> <p>The <code>reboot relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(RebootRelationalDatabaseRequestSchema)
  .output(RebootRelationalDatabaseResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
