import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        tenant: v.string(),
        emailAddress: v.string(),
        accountType: v.optional(v.literal('registered'), 'registered'),
        count: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersTenant: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        emailAddress: v.pipe(
          v.pipe(v.string(), v.email(), v.maxCodePoints(160)),
          v.description("The consumer's email address"),
        ),
        firstName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(160)),
          v.description("The consumer's first name"),
        ),
        lastName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(160)),
          v.description("The consumer's last name"),
        ),
        marketingPreferences: v.optional(
          v.pipe(
            ConsumerMarketingPreferenceSchema,
            v.description('The selected marketing preferences for the consumer'),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(160)),
            v.description("The consumer's password"),
          ),
        ),
        registrationSource: v.pipe(
          v.optional(v.picklist(['Native', 'Guest']), 'Native'),
          v.description(
            'The registration source of the consumer. Australia and New Zealand only support Guest',
          ),
        ),
      }),
    )
    .output(ConsumerCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersTenantMeCommunicationPreferences: t.procedure
    .input(v.object({ tenant: v.string() }))
    .output(CommunicationPreferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersTenantMeCommunicationPreferencesType: t.procedure
    .input(v.object({ tenant: v.string(), type: CommunicationTypesSchema }))
    .output(ChannelSubscriptionsWithDerivedFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumersTenantMeCommunicationPreferencesType: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        type: CommunicationTypesSchema,
        subscribedChannels: v.optional(
          v.pipe(
            v.array(CommunicationChannelsSchema),
            v.description('The list of channels that the consumer should only be subscribed to.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        type: CommunicationTypesSchema,
        channel: CommunicationChannelsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel: t.procedure
    .input(v.object({ tenant: v.string(), type: CommunicationTypesSchema, channel: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
