import { os } from '@orpc/server'
import {
  GetRelationalDatabaseParametersRequestSchema,
  GetRelationalDatabaseParametersResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetRelationalDatabaseParameters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters',
    description:
      '<p>Returns all of the runtime parameters offered by the underlying database software, or engine, for a specific database in Amazon Lightsail.</p> <p>In addition to the parameter names and values, this operation returns other information about each parameter. This information includes whether changes require a reboot, whether the parameter is modifiable, the allowed values, and the data types.</p>',
    successDescription: 'Success',
  })
  .input(GetRelationalDatabaseParametersRequestSchema)
  .output(GetRelationalDatabaseParametersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
