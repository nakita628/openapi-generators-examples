import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      authEventId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(v.array(ConnectionSchema))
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
