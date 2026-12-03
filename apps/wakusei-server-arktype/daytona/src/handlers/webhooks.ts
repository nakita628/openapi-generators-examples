import { os } from '@orpc/server'
import { type } from 'arktype'
import { WebhookAppPortalAccessSchema, WebhookInitializationStatusSchema } from '../components'

export const postWebhooksOrganizationsOrganizationIdAppPortalAccess = os
  .route({
    method: 'POST',
    path: '/webhooks/organizations/{organizationId}/app-portal-access',
    tags: ['webhooks'],
    summary: 'Get Svix Consumer App Portal access for an organization',
    successDescription: 'App Portal access generated successfully',
  })
  .input(type({ organizationId: type('string') }))
  .output(WebhookAppPortalAccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksOrganizationsOrganizationIdInitializationStatus = os
  .route({
    method: 'GET',
    path: '/webhooks/organizations/{organizationId}/initialization-status',
    tags: ['webhooks'],
    summary: 'Get webhook initialization status for an organization',
    successDescription: 'Webhook initialization status',
  })
  .input(type({ organizationId: type('string') }))
  .output(WebhookInitializationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksOrganizationsOrganizationIdInitialize = os
  .route({
    method: 'POST',
    path: '/webhooks/organizations/{organizationId}/initialize',
    tags: ['webhooks'],
    summary: 'Initialize webhooks for an organization',
    successStatus: 201,
    successDescription: 'Webhooks initialized successfully',
  })
  .input(type({ organizationId: type('string') }))
  .output(WebhookInitializationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksOrganizationsOrganizationIdRefreshEndpoints = os
  .route({
    method: 'POST',
    path: '/webhooks/organizations/{organizationId}/refresh-endpoints',
    tags: ['webhooks'],
    summary: 'Refresh cached endpoint presence flag for an organization',
    successStatus: 204,
    successDescription: 'Endpoint flag refreshed',
  })
  .input(type({ organizationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
