import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AccountSchema, AccountsListSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          id: Schema.Number.check(Schema.isInt()),
          confirmUnsafeAccountChange: Schema.optionalKey(Schema.Boolean),
          applyPretargetingToNonGuaranteedDeals: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
            }),
          ),
          bidderLocation: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                bidProtocol: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
                  }),
                ),
                maximumQps: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'The maximum queries per second the Ad Exchange will send.',
                  }),
                ),
                region: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The URL to which the Ad Exchange will send bid requests.',
                  }),
                ),
              }),
            ).annotate({ description: 'Your bidder locations that have distinct URLs.' }),
          ),
          cookieMatchingNid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
            }),
          ),
          cookieMatchingUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'The base URL used in cookie match requests.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#account')),
          ).annotate({ description: 'Resource type.' }),
          maximumActiveCreatives: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
            }),
          ),
          maximumTotalQps: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
            }),
          ),
          numberActiveCreatives: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The number of creatives that this account inserted or bid with in the last 30 days.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          id: Schema.Number.check(Schema.isInt()),
          confirmUnsafeAccountChange: Schema.optionalKey(Schema.Boolean),
          applyPretargetingToNonGuaranteedDeals: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When this is false, bid requests that include a deal ID for a private auction or preferred deal are always sent to your bidder. When true, all active pretargeting configs will be applied to private auctions and preferred deals. Programmatic Guaranteed deals (when enabled) are always sent to your bidder.',
            }),
          ),
          bidderLocation: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                bidProtocol: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The protocol that the bidder endpoint is using. OpenRTB protocols with prefix PROTOCOL_OPENRTB_PROTOBUF use proto buffer, otherwise use JSON.  Allowed values:  \n- PROTOCOL_ADX \n- PROTOCOL_OPENRTB_2_2 \n- PROTOCOL_OPENRTB_2_3 \n- PROTOCOL_OPENRTB_2_4 \n- PROTOCOL_OPENRTB_2_5 \n- PROTOCOL_OPENRTB_PROTOBUF_2_3 \n- PROTOCOL_OPENRTB_PROTOBUF_2_4 \n- PROTOCOL_OPENRTB_PROTOBUF_2_5',
                  }),
                ),
                maximumQps: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'The maximum queries per second the Ad Exchange will send.',
                  }),
                ),
                region: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The geographical region the Ad Exchange should send requests from. Only used by some quota systems, but always setting the value is recommended. Allowed values:  \n- ASIA \n- EUROPE \n- US_EAST \n- US_WEST',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The URL to which the Ad Exchange will send bid requests.',
                  }),
                ),
              }),
            ).annotate({ description: 'Your bidder locations that have distinct URLs.' }),
          ),
          cookieMatchingNid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The nid parameter value used in cookie match requests. Please contact your technical account manager if you need to change this.',
            }),
          ),
          cookieMatchingUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'The base URL used in cookie match requests.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#account')),
          ).annotate({ description: 'Resource type.' }),
          maximumActiveCreatives: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The maximum number of active creatives that an account can have, where a creative is active if it was inserted or bid with in the last 30 days. Please contact your technical account manager if you need to change this.',
            }),
          ),
          maximumTotalQps: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The sum of all bidderLocation.maximumQps values cannot exceed this. Please contact your technical account manager if you need to change this.',
            }),
          ),
          numberActiveCreatives: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The number of creatives that this account inserted or bid with in the last 30 days.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
