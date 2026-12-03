import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ChannelSubscriptionsWithDerivedFieldSchema,
  CommunicationChannelsSchema,
  CommunicationPreferencesSchema,
  CommunicationTypesSchema,
  ConsumerCreateResponseSchema,
  ConsumerMarketingPreferenceSchema,
} from '../components'

export const getConsumersTenant = os
  .route({
    method: 'GET',
    path: '/consumers/{tenant}',
    tags: ['Consumers', 'publicly-accessible'],
    summary: 'Get consumers details',
    description:
      'Currently this operation only supports retrieving a count of consumer accounts given an email address.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      tenant: z.string(),
      emailAddress: z.string(),
      accountType: z.literal('registered').default('registered'),
      count: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConsumersTenant = os
  .route({
    method: 'POST',
    path: '/consumers/{tenant}',
    tags: ['Consumers', 'publicly-accessible'],
    summary: 'Create consumer',
    description: 'Creates a consumer for the given tenant.',
    successStatus: 201,
    successDescription: 'Consumer created.',
  })
  .input(
    z.object({
      tenant: z.string(),
      emailAddress: z.email().max(160).meta({ description: "The consumer's email address" }),
      firstName: z.string().max(160).meta({ description: "The consumer's first name" }),
      lastName: z.string().max(160).meta({ description: "The consumer's last name" }),
      marketingPreferences: ConsumerMarketingPreferenceSchema.exactOptional(),
      password: z
        .string()
        .min(4)
        .max(160)
        .meta({ description: "The consumer's password" })
        .exactOptional(),
      registrationSource: z
        .enum(['Native', 'Guest'])
        .default('Native')
        .meta({
          description:
            'The registration source of the consumer. Australia and New Zealand only support Guest',
        })
        .exactOptional(),
    }),
  )
  .output(ConsumerCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConsumersTenantMeCommunicationPreferences = os
  .route({
    method: 'GET',
    path: '/consumers/{tenant}/me/communication-preferences',
    tags: ['Consumers', 'publicly-accessible'],
    summary: 'Get communication preferences',
    description: 'Get all communication preferences for a given consumer.',
    successDescription: 'Success',
  })
  .input(z.object({ tenant: z.string() }))
  .output(CommunicationPreferencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConsumersTenantMeCommunicationPreferencesType = os
  .route({
    method: 'GET',
    path: '/consumers/{tenant}/me/communication-preferences/{type}',
    tags: ['Consumers', 'publicly-accessible'],
    summary: "Get channel subscriptions for a given consumer's communication preference type",
    description: "Get channel subscriptions for a given consumer's communication preference type",
    successDescription: 'Success',
  })
  .input(z.object({ tenant: z.string(), type: CommunicationTypesSchema }))
  .output(ChannelSubscriptionsWithDerivedFieldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConsumersTenantMeCommunicationPreferencesType = os
  .route({
    method: 'PUT',
    path: '/consumers/{tenant}/me/communication-preferences/{type}',
    tags: ['Consumers', 'publicly-accessible'],
    summary:
      "Set only the channel subscriptions for a given consumer's communication preference type",
    description:
      "Set only the channel subscriptions for a given consumer's communication preference type. E.g., An empty list of subscribed Channels implies unsubscribe from all channels.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      tenant: z.string(),
      type: CommunicationTypesSchema,
      subscribedChannels: z
        .array(CommunicationChannelsSchema)
        .meta({
          description: 'The list of channels that the consumer should only be subscribed to.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel = os
  .route({
    method: 'POST',
    path: '/consumers/{tenant}/me/communication-preferences/{type}/subscribedChannels/{channel}',
    tags: ['Consumers', 'publicly-accessible'],
    summary: 'Subscribe to a specific communication preference channel',
    description: 'Subscribe to a specific communication preference channel.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      tenant: z.string(),
      type: CommunicationTypesSchema,
      channel: CommunicationChannelsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel = os
  .route({
    method: 'DELETE',
    path: '/consumers/{tenant}/me/communication-preferences/{type}/subscribedChannels/{channel}',
    tags: ['Consumers', 'publicly-accessible'],
    summary: 'Remove subscription of a specific communication preference channel',
    description: 'Remove subscription of a specific communication preference channel.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ tenant: z.string(), type: CommunicationTypesSchema, channel: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
