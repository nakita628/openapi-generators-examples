import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      connectorLabel: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        ),
      'forceDelete?': type('boolean').describe(
        'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
      ),
    }),
  )
  .output(UnregisterConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
