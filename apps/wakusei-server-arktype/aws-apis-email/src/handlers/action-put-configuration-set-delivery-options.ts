import { os } from '@orpc/server'
import { type } from 'arktype'
import { TlsPolicySchema } from '../components'

export const getActionPutConfigurationSetDeliveryOptions = os
  .route({
    method: 'GET',
    path: '/#Action=PutConfigurationSetDeliveryOptions',
    description: 'Adds or updates the delivery options for a configuration set.',
    successDescription: 'Success',
  })
  .input(
    type({
      ConfigurationSetName: type('string'),
      'DeliveryOptions?': type({
        'TlsPolicy?': type(TlsPolicySchema).and(
          type('unknown').describe(
            "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
          ),
        ),
      }).describe(
        'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
      ),
      Action: type("'PutConfigurationSetDeliveryOptions'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPutConfigurationSetDeliveryOptions = os
  .route({
    method: 'POST',
    path: '/#Action=PutConfigurationSetDeliveryOptions',
    description: 'Adds or updates the delivery options for a configuration set.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'PutConfigurationSetDeliveryOptions'"), Version: type("'2010-12-01'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
