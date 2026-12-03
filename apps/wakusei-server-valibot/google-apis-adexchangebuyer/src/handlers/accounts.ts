import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccountSchema, AccountsListSchema } from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    tags: ['accounts'],
    description: "Retrieves the authenticated user's list of accounts.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  )
  .output(AccountsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsId = os
  .route({
    method: 'GET',
    path: '/accounts/{id}',
    tags: ['accounts'],
    description: 'Gets one account by ID.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsId = os
  .route({
    method: 'PUT',
    path: '/accounts/{id}',
    tags: ['accounts'],
    description: 'Updates an existing account.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      confirmUnsafeAccountChange: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
      kind: v.optional(
        v.pipe(v.optional(v.string(), 'adexchangebuyer#account'), v.description('Resource type.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountsId = os
  .route({
    method: 'PATCH',
    path: '/accounts/{id}',
    tags: ['accounts'],
    description: 'Updates an existing account. This method supports patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      confirmUnsafeAccountChange: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
      kind: v.optional(
        v.pipe(v.optional(v.string(), 'adexchangebuyer#account'), v.description('Resource type.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
