import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetServersResponseSchema, VmServerAddressListSchema } from '../components'

export const postXAmzTargetAWSServerMigrationServiceV20161024GetServers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.GetServers',
    description:
      '<p>Describes the servers in your server catalog.</p> <p>Before you can describe your servers, you must import them using <a>ImportServerCatalog</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      vmServerAddressList: v.optional(
        v.intersect([
          VmServerAddressListSchema,
          v.pipe(v.any(), v.description('The server addresses.')),
        ]),
      ),
    }),
  )
  .output(GetServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
