import { os } from '@orpc/server'
import * as v from 'valibot'
import { AppResponseSchema } from '../components'

export const getAccountsAccountIdApps = os
  .route({
    method: 'GET',
    path: '/accounts/{account_id}/apps',
    tags: ['apps'],
    summary: 'Lists apps',
    description: 'List all applications for the specified account ID.',
    successDescription: 'List of apps for the specified account are returned',
  })
  .input(v.object({ account_id: v.string() }))
  .output(v.array(AppResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdApps = os
  .route({
    method: 'POST',
    path: '/accounts/{account_id}/apps',
    tags: ['apps'],
    summary: 'Creates an app',
    description: 'Creates an application with the specified properties.',
    successStatus: 201,
    successDescription: 'App created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
