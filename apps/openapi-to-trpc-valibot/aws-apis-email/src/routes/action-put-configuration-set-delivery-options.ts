import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TlsPolicySchema } from '../components'

const t = initTRPC.create()

export const ActionPutConfigurationSetDeliveryOptionsRouter = t.router({
  getActionPutConfigurationSetDeliveryOptions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutConfigurationSetDeliveryOptions: t.procedure
    .input(
      v.object({
        Action: v.literal('PutConfigurationSetDeliveryOptions'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
