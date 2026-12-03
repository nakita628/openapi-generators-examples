import { os } from '@orpc/server'
import {
  GetRelationalDatabaseMasterUserPasswordRequestSchema,
  GetRelationalDatabaseMasterUserPasswordResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPassword = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword',
    description:
      '<p>Returns the current, previous, or pending versions of the master user password for a Lightsail database.</p> <p>The <code>GetRelationalDatabaseMasterUserPassword</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName.</p>',
    successDescription: 'Success',
  })
  .input(GetRelationalDatabaseMasterUserPasswordRequestSchema)
  .output(GetRelationalDatabaseMasterUserPasswordResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
