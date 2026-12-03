import { os } from '@orpc/server'
import * as v from 'valibot'

export const getWebhooksRegistrations = os
  .route({
    method: 'GET',
    path: '/webhooks/registrations',
    tags: ['webhooks'],
    summary: 'Get webhook registrations',
    description: 'Get webhook registrations',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksRegistrations = os
  .route({
    method: 'POST',
    path: '/webhooks/registrations',
    tags: ['webhooks'],
    summary: 'Register a webhook',
    description: 'Register a webhook',
    successStatus: 201,
  })
  .input(
    v.object({
      topic: v.pipe(
        v.picklist([
          'listings/update',
          'listings/publish',
          'listings/bumps-ran-out',
          'orders/create',
          'orders/update',
          'payments/create',
          'payments/update',
          'app/uninstalled',
        ]),
        v.description(
          'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
        ),
      ),
      url: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksRegistrationsId = os
  .route({
    method: 'GET',
    path: '/webhooks/registrations/{id}',
    tags: ['webhooks'],
    summary: 'Get details of a webhook registration',
    description: 'Get details of a webhook registration',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksRegistrationsId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/registrations/{id}',
    tags: ['webhooks'],
    summary: 'Remove a webhook',
    description: 'Remove a webhook',
    successStatus: 204,
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
