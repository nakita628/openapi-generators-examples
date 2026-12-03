import { oc } from '@orpc/contract'
import * as z from 'zod'
import { GetConnectionResponseSchema } from './components'

export const contract = {
  getConnectionsConnectionId: oc
    .route({
      method: 'GET',
      path: '/@connections/{connectionId}',
      description: 'Get information about the connection with the provided id.',
      successDescription: 'Success',
    })
    .input(z.object({ connectionId: z.string() }))
    .output(GetConnectionResponseSchema),
  postConnectionsConnectionId: oc
    .route({
      method: 'POST',
      path: '/@connections/{connectionId}',
      description: 'Sends the provided data to the specified connection.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        connectionId: z.string(),
        Data: z
          .string()
          .max(131072)
          .meta({
            description: 'The data to be sent to the client specified by its connection id.',
          }),
      }),
    ),
  deleteConnectionsConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/@connections/{connectionId}',
      description: 'Delete the connection with the provided id.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ connectionId: z.string() })),
}
