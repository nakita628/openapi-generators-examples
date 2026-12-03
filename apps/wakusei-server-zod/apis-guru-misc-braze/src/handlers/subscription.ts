import { os } from '@orpc/server'
import * as z from 'zod'

export const getSubscriptionStatusGet = os
  .route({
    method: 'GET',
    path: '/subscription/status/get',
    tags: ['Subscription Groups', 'SMS'],
    summary: "List User's  Subscription Group Status - SMS",
    description:
      'Use the endpoint below to get the subscription state of a user in a subscription group. The response from this endpoint will include the external ID and either subscribed, unsubscribed, or unknown for the specific subscription group requested in the API call. This can be used to update the subscription group state in subsequent API calls or to be displayed on a hosted web page.\n\n> *Either `external_id` or `email` are required.\n\n## Response\n\nAll successful responses will return `subscribed`, `unsubscribed`, or `unknown` depending on status and user history with the subscription group.\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n  "status": {\n    "1": "Unsubscribed",\n    "2": "Subscribed"\n  },\n  "message": "success"\n}\n```',
  })
  .input(
    z.object({
      subscription_group_id: z
        .string()
        .meta({ examples: ['{{subscription_group_id}}'] })
        .exactOptional(),
      external_id: z
        .string()
        .meta({ examples: ['{{external_identifier}}'] })
        .exactOptional(),
      phone: z
        .string()
        .meta({ examples: ['+11112223333'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubscriptionUserStatus = os
  .route({
    method: 'GET',
    path: '/subscription/user/status',
    tags: ['Subscription Groups', 'SMS'],
    summary: "List User's Subscription Group - SMS",
    description:
      'Use the endpoint below to list and get the subscription groups of a certain user.\n\n> If there are multiple users (multiple external ids) who share the same email address, all users will be returned as a separate user (even if they have the same email address or subscription group).',
  })
  .input(
    z.object({
      external_id: z
        .string()
        .meta({ examples: ['{{external_id}}'] })
        .exactOptional(),
      limit: z
        .string()
        .meta({ examples: ['100'] })
        .exactOptional(),
      offset: z
        .string()
        .meta({ examples: ['1'] })
        .exactOptional(),
      phone: z
        .string()
        .meta({ examples: ['+11112223333'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
