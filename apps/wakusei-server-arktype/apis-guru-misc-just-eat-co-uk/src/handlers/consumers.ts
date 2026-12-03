import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      tenant: type('string'),
      emailAddress: type('string'),
      accountType: type("'registered'"),
      count: type('string'),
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
    type({
      tenant: type('string'),
      emailAddress: type('string.email')
        .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
        .describe("The consumer's email address"),
      firstName: type('string')
        .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
        .describe("The consumer's first name"),
      lastName: type('string')
        .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
        .describe("The consumer's last name"),
      'marketingPreferences?': ConsumerMarketingPreferenceSchema,
      'password?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
        .describe("The consumer's password"),
      'registrationSource?': type("'Native' | 'Guest'").describe(
        'The registration source of the consumer. Australia and New Zealand only support Guest',
      ),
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
  .input(type({ tenant: type('string') }))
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
  .input(type({ tenant: type('string'), type: CommunicationTypesSchema }))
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
    type({
      tenant: type('string'),
      type: CommunicationTypesSchema,
      'subscribedChannels?': type(CommunicationChannelsSchema)
        .array()
        .describe('The list of channels that the consumer should only be subscribed to.'),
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
    type({
      tenant: type('string'),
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
  .input(type({ tenant: type('string'), type: CommunicationTypesSchema, channel: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
