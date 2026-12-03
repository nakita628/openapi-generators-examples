import { os } from '@orpc/server'
import { SvixURLSchema } from '../components'

export const postWebhooksSvix = os
  .route({
    method: 'POST',
    path: '/webhooks/svix',
    tags: ['Webhooks'],
    summary: 'Create a Svix app',
    description: 'Create a Svix app and associate it with the current instance',
    successDescription:
      'Response that contains a temporary Svix URL to access management dashboard',
  })
  .output(SvixURLSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksSvix = os
  .route({
    method: 'DELETE',
    path: '/webhooks/svix',
    tags: ['Webhooks'],
    summary: 'Delete a Svix app',
    description: 'Delete a Svix app and disassociate it from the current instance',
    successStatus: 204,
    successDescription: 'Svix app was successfully deleted',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksSvixUrl = os
  .route({
    method: 'POST',
    path: '/webhooks/svix_url',
    tags: ['Webhooks'],
    summary: 'Create a Svix Dashboard URL',
    description:
      "Generate a new URL for accessing the Svix's management dashboard for that particular instance",
    successDescription:
      'Response that contains a temporary Svix URL to access management dashboard',
  })
  .output(SvixURLSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
