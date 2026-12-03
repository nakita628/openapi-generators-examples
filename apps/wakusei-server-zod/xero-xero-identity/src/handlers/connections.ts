import { os } from '@orpc/server'
import * as z from 'zod'
import { ConnectionSchema } from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/Connections',
    tags: ['identity'],
    summary: 'Retrieves the connections for this user',
    description: 'Override the base server url that include version',
    successDescription:
      'Success - return response of type Connections array with 0 to n Connection',
  })
  .input(z.object({ authEventId: z.uuid().exactOptional() }))
  .output(z.array(ConnectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectionsId = os
  .route({
    method: 'DELETE',
    path: '/Connections/{id}',
    tags: ['identity'],
    summary: 'Deletes a connection for this user (i.e. disconnect a tenant)',
    description: 'Override the base server url that include version',
    successStatus: 204,
    successDescription: 'Success - connection has been deleted no content returned',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
