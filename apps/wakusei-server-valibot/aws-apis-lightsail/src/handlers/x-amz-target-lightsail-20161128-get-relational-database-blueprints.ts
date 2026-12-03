import { os } from '@orpc/server'
import {
  GetRelationalDatabaseBlueprintsRequestSchema,
  GetRelationalDatabaseBlueprintsResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetRelationalDatabaseBlueprints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints',
    description:
      '<p>Returns a list of available database blueprints in Amazon Lightsail. A blueprint describes the major engine version of a database.</p> <p>You can use a blueprint ID to create a new database that runs a specific database engine.</p>',
    successDescription: 'Success',
  })
  .input(GetRelationalDatabaseBlueprintsRequestSchema)
  .output(GetRelationalDatabaseBlueprintsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
