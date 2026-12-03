import { os } from '@orpc/server'
import * as v from 'valibot'
import { WebhookInstanceSchema } from '../components'

export const getWebhookInstances = os
  .route({
    method: 'GET',
    path: '/webhook_instances/',
    tags: ['WebhookInstances'],
    summary: 'GET a WebhookInstance',
    description:
      'GET a WebhookInstance from the queue. After processing it successfully, DELETE it and GET the next one. When a 204 is received, the queue is empty and the polling process can sleep for a while.',
    successDescription: 'Success',
  })
  .output(WebhookInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhookInstancesGuid = os
  .route({
    method: 'DELETE',
    path: '/webhook_instances/{guid}',
    tags: ['WebhookInstances'],
    summary: 'DELETE a WebhookInstance',
    description: 'DELETE a specific WebhookInstance',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      guid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
