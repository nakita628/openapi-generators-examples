import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetConnectionResponseSchema } from '../components'

export const getConnectionsConnectionId = os
  .route({
    method: 'GET',
    path: '/@connections/{connectionId}',
    description: 'Get information about the connection with the provided id.',
    successDescription: 'Success',
  })
  .input(v.object({ connectionId: v.string() }))
  .output(GetConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnectionsConnectionId = os
  .route({
    method: 'POST',
    path: '/@connections/{connectionId}',
    description: 'Sends the provided data to the specified connection.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      connectionId: v.string(),
      Data: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(131072)),
        v.description('The data to be sent to the client specified by its connection id.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectionsConnectionId = os
  .route({
    method: 'DELETE',
    path: '/@connections/{connectionId}',
    description: 'Delete the connection with the provided id.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ connectionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
