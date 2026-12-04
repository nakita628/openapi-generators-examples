import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApiResponseSchema, ConnectionStatusSchema } from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/connections',
    tags: ['connections'],
    summary: 'Get connections details',
    description:
      'Returns the active users and info about their current uploads/downloads. An authenticated SSH connection with no open SFTP, SCP or SSH command session is listed with protocol `SSH` and no command',
    successDescription: 'successful operation',
  })
  .output(v.array(ConnectionStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectionsConnectionID = os
  .route({
    method: 'DELETE',
    path: '/connections/{connectionID}',
    tags: ['connections'],
    summary: 'Close connection',
    description: 'Terminates an active connection',
    successDescription: 'successful operation',
  })
  .input(v.object({ connectionID: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
