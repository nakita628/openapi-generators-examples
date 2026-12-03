import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TlsPolicySchema } from '../components'

const t = initTRPC.create()

export const ActionPutConfigurationSetDeliveryOptionsRouter = t.router({
  getActionPutConfigurationSetDeliveryOptions: t.procedure
    .input(
      z.object({
        ConfigurationSetName: z.string(),
        DeliveryOptions: z
          .object({
            TlsPolicy: z
              .intersection(
                TlsPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is <code>Require</code>, messages are only delivered if a TLS connection can be established. If the value is <code>Optional</code>, messages can be delivered in plain text if a TLS connection can't be established.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
          })
          .exactOptional(),
        Action: z.literal('PutConfigurationSetDeliveryOptions'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutConfigurationSetDeliveryOptions: t.procedure
    .input(
      z.object({
        Action: z.literal('PutConfigurationSetDeliveryOptions'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
