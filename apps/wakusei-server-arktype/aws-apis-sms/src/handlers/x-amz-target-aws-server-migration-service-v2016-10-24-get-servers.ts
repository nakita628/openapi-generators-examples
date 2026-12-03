import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'vmServerAddressList?': type(VmServerAddressListSchema).and(
        type('unknown').describe('The server addresses.'),
      ),
    }),
  )
  .output(GetServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
