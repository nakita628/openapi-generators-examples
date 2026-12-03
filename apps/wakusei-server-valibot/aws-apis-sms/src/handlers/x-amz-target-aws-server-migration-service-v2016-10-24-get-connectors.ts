import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetConnectorsResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetConnectors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors',
    description: 'Describes the connectors registered with the Server Migration Service.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(GetConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
