import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChannelSubscriptionsWithDerivedFieldSchema,
  CommunicationChannelsSchema,
  CommunicationPreferencesSchema,
  CommunicationTypesSchema,
  ConsumerCreateResponseSchema,
  ConsumerMarketingPreferenceSchema,
} from '../components'

const t = initTRPC.create()

export const consumersRouter = t.router({
  getConsumersTenant: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        emailAddress: z.string(),
        accountType: z.literal('registered').default('registered'),
        count: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersTenant: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        emailAddress: z.email().max(160).meta({ description: "The consumer's email address" }),
        firstName: z.string().max(160).meta({ description: "The consumer's first name" }),
        lastName: z.string().max(160).meta({ description: "The consumer's last name" }),
        marketingPreferences: ConsumerMarketingPreferenceSchema.meta({
          description: 'The selected marketing preferences for the consumer',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersTenantMeCommunicationPreferences: t.procedure
    .input(z.object({ tenant: z.string() }))
    .output(CommunicationPreferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersTenantMeCommunicationPreferencesType: t.procedure
    .input(z.object({ tenant: z.string(), type: CommunicationTypesSchema }))
    .output(ChannelSubscriptionsWithDerivedFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumersTenantMeCommunicationPreferencesType: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        type: CommunicationTypesSchema,
        channel: CommunicationChannelsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel: t.procedure
    .input(z.object({ tenant: z.string(), type: CommunicationTypesSchema, channel: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
