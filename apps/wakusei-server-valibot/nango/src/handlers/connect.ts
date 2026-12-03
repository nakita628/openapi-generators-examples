import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConnectSessionInputSchema,
  ConnectSessionReconnectInputSchema,
  ConnectSessionSchema,
} from '../components'

export const postConnectSessions = os
  .route({
    method: 'POST',
    path: '/connect/sessions',
    summary: 'Create connect session',
    description: 'Create a new connect session',
    successStatus: 201,
    successDescription: 'Successfully created a connect session',
  })
  .input(ConnectSessionInputSchema)
  .output(v.object({ data: ConnectSessionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnectSessionsReconnect = os
  .route({
    method: 'POST',
    path: '/connect/sessions/reconnect',
    summary: 'Reconnect with connect session',
    description:
      "Create a new connect session to reconnect to a specific integration. The token is used like a standard connect session.\nOnly connections created with a connect session are compatible with this endpoint.\nUse this method when a user needs to input new credentials or to manually refresh token.\nThe connection keeps its connection ID. When the user authorizes, the connection's tags are replaced by the ones built from `tags` and `end_user`. If that leaves no tags, for example when neither is passed or `tags` is `{}`, the connection keeps its existing tags.\n",
    successStatus: 201,
    successDescription: 'Successfully created a connect session',
  })
  .input(ConnectSessionReconnectInputSchema)
  .output(v.object({ data: ConnectSessionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectSession = os
  .route({
    method: 'GET',
    path: '/connect/session',
    summary: 'Get connect session',
    description: 'Retrieve a connect session',
    successDescription: 'Successfully retrieved a connect session',
  })
  .output(v.object({ data: ConnectSessionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectSession = os
  .route({
    method: 'DELETE',
    path: '/connect/session',
    summary: 'Delete connect session',
    description: 'Delete a connect session',
    successStatus: 204,
    successDescription: 'Successfully deleted a connect session',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
