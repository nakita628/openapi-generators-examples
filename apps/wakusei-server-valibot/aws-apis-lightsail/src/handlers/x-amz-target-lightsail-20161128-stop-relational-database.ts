import { os } from '@orpc/server'
import {
  StopRelationalDatabaseRequestSchema,
  StopRelationalDatabaseResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128StopRelationalDatabase = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase',
    description:
      '<p>Stops a specific database that is currently running in Amazon Lightsail.</p> <p>The <code>stop relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(StopRelationalDatabaseRequestSchema)
  .output(StopRelationalDatabaseResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
