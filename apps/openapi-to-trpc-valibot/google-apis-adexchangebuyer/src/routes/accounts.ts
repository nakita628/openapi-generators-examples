import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountSchema, AccountsListSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    )
    .output(AccountsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        id: v.pipe(v.number(), v.integer()),
        confirmUnsafeAccountChange: v.optional(v.boolean()),
        applyPretargetingToNonGuaranteedDeals: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
            ),
          ),
        ),
        bidderLocation: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  bidProtocol: v.pipe(
                    v.string(),
                    v.description(
                      'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
                    ),
                  ),
                  maximumQps: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The maximum queries per second the Ad Exchange will send.'),
                  ),
                  region: v.pipe(
                    v.string(),
                    v.description(
                      'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
                    ),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('The URL to which the Ad Exchange will send bid requests.'),
                  ),
                }),
              ),
            ),
            v.description('Your bidder locations that have distinct URLs.'),
          ),
        ),
        cookieMatchingNid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
            ),
          ),
        ),
        cookieMatchingUrl: v.optional(
          v.pipe(v.string(), v.description('The base URL used in cookie match requests.')),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'adexchangebuyer#account'),
          v.description('Resource type.'),
        ),
        maximumActiveCreatives: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
            ),
          ),
        ),
        maximumTotalQps: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
            ),
          ),
        ),
        numberActiveCreatives: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of creatives that this account inserted or bid with in the last 30 days.',
            ),
          ),
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        id: v.pipe(v.number(), v.integer()),
        confirmUnsafeAccountChange: v.optional(v.boolean()),
        applyPretargetingToNonGuaranteedDeals: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
            ),
          ),
        ),
        bidderLocation: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  bidProtocol: v.pipe(
                    v.string(),
                    v.description(
                      'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
                    ),
                  ),
                  maximumQps: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description('The maximum queries per second the Ad Exchange will send.'),
                  ),
                  region: v.pipe(
                    v.string(),
                    v.description(
                      'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
                    ),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('The URL to which the Ad Exchange will send bid requests.'),
                  ),
                }),
              ),
            ),
            v.description('Your bidder locations that have distinct URLs.'),
          ),
        ),
        cookieMatchingNid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
            ),
          ),
        ),
        cookieMatchingUrl: v.optional(
          v.pipe(v.string(), v.description('The base URL used in cookie match requests.')),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'adexchangebuyer#account'),
          v.description('Resource type.'),
        ),
        maximumActiveCreatives: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
            ),
          ),
        ),
        maximumTotalQps: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
            ),
          ),
        ),
        numberActiveCreatives: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of creatives that this account inserted or bid with in the last 30 days.',
            ),
          ),
        ),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
