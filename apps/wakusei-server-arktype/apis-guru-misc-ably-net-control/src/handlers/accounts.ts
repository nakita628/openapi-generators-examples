import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ account_id: type('string') }))
  .output(type(AppResponseSchema).array())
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
    type({
      account_id: type('string'),
      'apnsCertificate?': type('string | null').describe(
        'The Apple Push Notification service certificate.',
      ),
      'apnsPrivateKey?': type('string | null').describe(
        'The Apple Push Notification service private key.',
      ),
      'apnsUseSandboxEndpoint?': type('boolean | null').describe(
        'The Apple Push Notification service sandbox endpoint.',
      ),
      'fcmKey?': type('string | null').describe('The Firebase Cloud Messaging key.'),
      name: type('string').describe('The name of the application for your reference only.'),
      'status?': type("'enabled' | 'disabled'").describe(
        'The status of the application. Can be `enabled` or `disabled`. Enabled means available to accept inbound connections and all services are available.',
      ),
      'tlsOnly?': type('boolean | null').describe('Enforce TLS for all connections.'),
    }),
  )
  .output(AppResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
