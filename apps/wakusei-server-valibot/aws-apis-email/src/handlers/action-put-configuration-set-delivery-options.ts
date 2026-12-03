import { os } from '@orpc/server'
import * as v from 'valibot'
import { TlsPolicySchema } from '../components'

export const getActionPutConfigurationSetDeliveryOptions = os
  .route({
    method: 'GET',
    path: '/#Action=PutConfigurationSetDeliveryOptions',
    description: 'Adds or updates the delivery options for a configuration set.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConfigurationSetName: v.string(),
      DeliveryOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              TlsPolicy: v.intersect([
                TlsPolicySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
          ),
        ),
      ),
      Action: v.literal('PutConfigurationSetDeliveryOptions'),
      Version: v.literal('2010-12-01'),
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
    v.object({
      Action: v.literal('PutConfigurationSetDeliveryOptions'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
