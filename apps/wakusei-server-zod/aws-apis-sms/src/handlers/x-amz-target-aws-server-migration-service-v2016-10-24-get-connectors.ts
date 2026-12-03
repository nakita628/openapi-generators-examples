import { os } from '@orpc/server'
import * as z from 'zod'
import { GetConnectorsResponseSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetConnectors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetConnectors',
    description: 'Describes the connectors registered with the Server Migration Service.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(GetConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
