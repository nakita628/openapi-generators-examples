import { os } from '@orpc/server'
import {
  GetRelationalDatabaseBundlesRequestSchema,
  GetRelationalDatabaseBundlesResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetRelationalDatabaseBundles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles',
    description:
      '<p>Returns the list of bundles that are available in Amazon Lightsail. A bundle describes the performance specifications for a database.</p> <p>You can use a bundle ID to create a new database with explicit performance specifications.</p>',
    successDescription: 'Success',
  })
  .input(GetRelationalDatabaseBundlesRequestSchema)
  .output(GetRelationalDatabaseBundlesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
