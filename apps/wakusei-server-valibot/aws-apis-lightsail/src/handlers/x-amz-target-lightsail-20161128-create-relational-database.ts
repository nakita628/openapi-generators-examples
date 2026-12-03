import { os } from '@orpc/server'
import {
  CreateRelationalDatabaseRequestSchema,
  CreateRelationalDatabaseResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128CreateRelationalDatabase = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase',
    description:
      '<p>Creates a new database in Amazon Lightsail.</p> <p>The <code>create relational database</code> operation supports tag-based access control via request tags. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateRelationalDatabaseRequestSchema)
  .output(CreateRelationalDatabaseResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
