import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      connectorLabel: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
        v.description(
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        ),
      ),
      forceDelete: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
          ),
        ),
      ),
    }),
  )
  .output(UnregisterConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
