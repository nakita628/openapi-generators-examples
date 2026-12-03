import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AppResponseSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsAccountIdApps: t.procedure
    .input(v.object({ account_id: v.string() }))
    .output(v.array(AppResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdApps: t.procedure
    .input(
      v.object({
        account_id: v.string(),
        apnsCertificate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The Apple Push Notification service certificate.'),
          ),
        ),
        apnsPrivateKey: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The Apple Push Notification service private key.'),
          ),
        ),
        apnsUseSandboxEndpoint: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('The Apple Push Notification service sandbox endpoint.'),
          ),
        ),
        fcmKey: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The Firebase Cloud Messaging key.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the application for your reference only.'),
          v.metadata({ examples: ['My App'] }),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['enabled', 'disabled']),
            v.description(
              'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
            ),
            v.metadata({ examples: ['enabled'] }),
          ),
        ),
        tlsOnly: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Enforce TLS for all connections.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(AppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
