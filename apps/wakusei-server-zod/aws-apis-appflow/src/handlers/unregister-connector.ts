import { os } from '@orpc/server'
import * as z from 'zod'
import { UnregisterConnectorResponseSchema } from '../components'

export const postUnregisterConnector = os
  .route({
    method: 'POST',
    path: '/unregister-connector',
    description:
      'Unregisters the custom connector registered in your account that matches the connector label provided in the request.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      connectorLabel: z
        .string()
        .regex(/[a-zA-Z0-9][\w!@#.-]+/)
        .max(256)
        .meta({
          description:
            'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        }),
      forceDelete: z
        .boolean()
        .meta({
          description:
            'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
        })
        .exactOptional(),
    }),
  )
  .output(UnregisterConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
