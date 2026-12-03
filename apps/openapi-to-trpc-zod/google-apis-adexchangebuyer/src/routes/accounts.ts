import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountSchema, AccountsListSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    )
    .output(AccountsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        id: z.int(),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        id: z.int(),
        confirmUnsafeAccountChange: z.boolean().exactOptional(),
        applyPretargetingToNonGuaranteedDeals: z
          .boolean()
          .meta({
            description:
              'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
          })
          .exactOptional(),
        bidderLocation: z
          .array(
            z.object({
              bidProtocol: z
                .string()
                .meta({
                  description:
                    'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
                })
                .exactOptional(),
              maximumQps: z
                .int32()
                .meta({ description: 'The maximum queries per second the Ad Exchange will send.' })
                .exactOptional(),
              region: z
                .string()
                .meta({
                  description:
                    'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
                })
                .exactOptional(),
              url: z
                .string()
                .meta({ description: 'The URL to which the Ad Exchange will send bid requests.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Your bidder locations that have distinct URLs.' })
          .exactOptional(),
        cookieMatchingNid: z
          .string()
          .meta({
            description:
              'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
          })
          .exactOptional(),
        cookieMatchingUrl: z
          .string()
          .meta({ description: 'The base URL used in cookie match requests.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#account')
          .meta({ description: 'Resource type.' })
          .exactOptional(),
        maximumActiveCreatives: z
          .int32()
          .meta({
            description:
              'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
          })
          .exactOptional(),
        maximumTotalQps: z
          .int32()
          .meta({
            description:
              'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
          })
          .exactOptional(),
        numberActiveCreatives: z
          .int32()
          .meta({
            description:
              'The number of creatives that this account inserted or bid with in the last 30 days.',
          })
          .exactOptional(),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        id: z.int(),
        confirmUnsafeAccountChange: z.boolean().exactOptional(),
        applyPretargetingToNonGuaranteedDeals: z
          .boolean()
          .meta({
            description:
              'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
          })
          .exactOptional(),
        bidderLocation: z
          .array(
            z.object({
              bidProtocol: z
                .string()
                .meta({
                  description:
                    'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
                })
                .exactOptional(),
              maximumQps: z
                .int32()
                .meta({ description: 'The maximum queries per second the Ad Exchange will send.' })
                .exactOptional(),
              region: z
                .string()
                .meta({
                  description:
                    'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
                })
                .exactOptional(),
              url: z
                .string()
                .meta({ description: 'The URL to which the Ad Exchange will send bid requests.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Your bidder locations that have distinct URLs.' })
          .exactOptional(),
        cookieMatchingNid: z
          .string()
          .meta({
            description:
              'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
          })
          .exactOptional(),
        cookieMatchingUrl: z
          .string()
          .meta({ description: 'The base URL used in cookie match requests.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#account')
          .meta({ description: 'Resource type.' })
          .exactOptional(),
        maximumActiveCreatives: z
          .int32()
          .meta({
            description:
              'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
          })
          .exactOptional(),
        maximumTotalQps: z
          .int32()
          .meta({
            description:
              'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
          })
          .exactOptional(),
        numberActiveCreatives: z
          .int32()
          .meta({
            description:
              'The number of creatives that this account inserted or bid with in the last 30 days.',
          })
          .exactOptional(),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
