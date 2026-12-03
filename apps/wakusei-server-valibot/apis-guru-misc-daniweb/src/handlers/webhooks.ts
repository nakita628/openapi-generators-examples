import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EndpointDeleteWebhooksIDSchema,
  EndpointGetWebhooksSchema,
  EndpointPostWebhooksSchema,
} from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['webhooks'],
    description: 'Fetch a listing of all webhooks owned by the current user/bubble combination.',
    successDescription: 'Valid Response',
  })
  .output(EndpointGetWebhooksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['webhooks'],
    description:
      "Register a new webhook for the current user/bubble combination. Specify an object_id to only be notified on an event related to that specific Conversation ID, Group ID, or User ID. Your access token must have access to the user being tracked, user you are in the conversation with, or user who created the group. You must be connected with a user in order to keep track of their online status. Alternatively, do not specify an object_id to be notified on all events that are related to conversations you're in, groups you're a member of, or users you are in conversations with. You may only have one webhook for each object_id/event. The webhook URI must reside on your own server. Webhooks do not expire when the access token used to create them expires. However, they will temporarily cease to function if the user who created them deauthorizes access to the application (effectively no longer existing within the bubble), unless/until the user reauthorizes the application using OAuth.",
    successDescription: 'Valid Response',
  })
  .output(EndpointPostWebhooksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksID = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{ID}',
    tags: ['webhooks'],
    description:
      'Delete a webhook that was previously registered by the current user/bubble combination.',
    successDescription: 'Valid Response',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .output(EndpointDeleteWebhooksIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
