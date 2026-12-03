import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AppResponseSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAccountIdApps: t.procedure
    .input(z.object({ account_id: z.string() }))
    .output(z.array(AppResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdApps: t.procedure
    .input(
      z.object({
        account_id: z.string(),
        apnsCertificate: z
          .string()
          .nullable()
          .meta({ description: 'The Apple Push Notification service certificate.' })
          .exactOptional(),
        apnsPrivateKey: z
          .string()
          .nullable()
          .meta({ description: 'The Apple Push Notification service private key.' })
          .exactOptional(),
        apnsUseSandboxEndpoint: z
          .boolean()
          .nullable()
          .meta({ description: 'The Apple Push Notification service sandbox endpoint.' })
          .exactOptional(),
        fcmKey: z
          .string()
          .nullable()
          .meta({ description: 'The Firebase Cloud Messaging key.', examples: [false] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the application for your reference only.',
            examples: ['My App'],
          }),
        status: z
          .enum(['enabled', 'disabled'])
          .meta({
            description:
              'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
            examples: ['enabled'],
          })
          .exactOptional(),
        tlsOnly: z
          .boolean()
          .nullable()
          .meta({ description: 'Enforce TLS for all connections.', examples: [true] })
          .exactOptional(),
      }),
    )
    .output(AppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
