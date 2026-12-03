import { os } from '@orpc/server'
import {
  UpdateRelationalDatabaseRequestSchema,
  UpdateRelationalDatabaseResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128UpdateRelationalDatabase = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase',
    description:
      '<p>Allows the update of one or more attributes of a database in Amazon Lightsail.</p> <p>Updates are applied immediately, or in cases where the updates could result in an outage, are applied during the database\'s predefined maintenance window.</p> <p>The <code>update relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateRelationalDatabaseRequestSchema)
  .output(UpdateRelationalDatabaseResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
