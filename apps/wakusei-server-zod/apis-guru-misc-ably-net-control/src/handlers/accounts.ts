import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ account_id: z.string() }))
  .output(z.array(AppResponseSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
