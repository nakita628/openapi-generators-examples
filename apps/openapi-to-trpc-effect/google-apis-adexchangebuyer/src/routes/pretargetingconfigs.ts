import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PretargetingConfigListSchema, PretargetingConfigSchema } from '../components'

const t = initTRPC.create()

export const pretargetingconfigsRouter = t.router({
  getPretargetingconfigsAccountId: t.procedure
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
          accountId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PretargetingConfigListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPretargetingconfigsAccountId: t.procedure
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
          accountId: Schema.String,
          billingId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
            }),
          ),
          configId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The config id; generated automatically. Leave this field blank for insert requests.',
            }),
          ),
          configName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the config. Must be unique. Required for all requests.',
            }),
          ),
          creativeType: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
            }),
          ),
          dimensions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                height: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Height in pixels.' }),
                ),
                width: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Width in pixels.' }),
                ),
              }),
            ).annotate({
              description:
                'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
            }),
          ),
          excludedContentLabels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
            }),
          ),
          excludedGeoCriteriaIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these geo criteria ids will not match.',
            }),
          ),
          excludedPlacements: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                token: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The type of the placement.' }),
                ),
              }),
            ).annotate({
              description: 'Requests containing any of these placements will not match.',
            }),
          ),
          excludedUserLists: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these users list ids will not match.',
            }),
          ),
          excludedVerticals: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
            }),
          ),
          geoCriteriaIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these geo criteria ids will match.',
            }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this config is active. Required for all requests.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#pretargetingConfig')),
          ).annotate({
            description: 'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
          }),
          languages: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Request containing any of these language codes will match.',
            }),
          ),
          maximumQps: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
            }),
          ),
          minimumViewabilityDecile: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
            }),
          ),
          mobileCarriers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
            }),
          ),
          mobileDevices: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
            }),
          ),
          mobileOperatingSystemVersions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
            }),
          ),
          placements: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                token: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The type of the placement.' }),
                ),
              }),
            ).annotate({ description: 'Requests containing any of these placements will match.' }),
          ),
          platforms: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
            }),
          ),
          supportedCreativeAttributes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
            }),
          ),
          userIdentifierDataRequired: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
            }),
          ),
          userLists: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these user list ids will match.',
            }),
          ),
          vendorTypes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
            }),
          ),
          verticals: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these vertical ids will match.',
            }),
          ),
          videoPlayerSizes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                aspectRatio: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                  }),
                ),
                minHeight: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The minimum player height in pixels. Leave this field blank to match any player height.',
                  }),
                ),
                minWidth: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The minimum player width in pixels. Leave this field blank to match any player width.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Video requests satisfying any of these player size constraints will match.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PretargetingConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPretargetingconfigsAccountIdConfigId: t.procedure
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
          accountId: Schema.String,
          configId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PretargetingConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPretargetingconfigsAccountIdConfigId: t.procedure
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
          accountId: Schema.String,
          configId: Schema.String,
          billingId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
            }),
          ),
          configName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the config. Must be unique. Required for all requests.',
            }),
          ),
          creativeType: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
            }),
          ),
          dimensions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                height: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Height in pixels.' }),
                ),
                width: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Width in pixels.' }),
                ),
              }),
            ).annotate({
              description:
                'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
            }),
          ),
          excludedContentLabels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
            }),
          ),
          excludedGeoCriteriaIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these geo criteria ids will not match.',
            }),
          ),
          excludedPlacements: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                token: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The type of the placement.' }),
                ),
              }),
            ).annotate({
              description: 'Requests containing any of these placements will not match.',
            }),
          ),
          excludedUserLists: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these users list ids will not match.',
            }),
          ),
          excludedVerticals: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
            }),
          ),
          geoCriteriaIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these geo criteria ids will match.',
            }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this config is active. Required for all requests.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#pretargetingConfig')),
          ).annotate({
            description: 'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
          }),
          languages: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Request containing any of these language codes will match.',
            }),
          ),
          maximumQps: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
            }),
          ),
          minimumViewabilityDecile: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
            }),
          ),
          mobileCarriers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
            }),
          ),
          mobileDevices: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
            }),
          ),
          mobileOperatingSystemVersions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
            }),
          ),
          placements: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                token: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The type of the placement.' }),
                ),
              }),
            ).annotate({ description: 'Requests containing any of these placements will match.' }),
          ),
          platforms: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
            }),
          ),
          supportedCreativeAttributes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
            }),
          ),
          userIdentifierDataRequired: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
            }),
          ),
          userLists: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these user list ids will match.',
            }),
          ),
          vendorTypes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
            }),
          ),
          verticals: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these vertical ids will match.',
            }),
          ),
          videoPlayerSizes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                aspectRatio: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                  }),
                ),
                minHeight: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The minimum player height in pixels. Leave this field blank to match any player height.',
                  }),
                ),
                minWidth: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The minimum player width in pixels. Leave this field blank to match any player width.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Video requests satisfying any of these player size constraints will match.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PretargetingConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePretargetingconfigsAccountIdConfigId: t.procedure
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
          accountId: Schema.String,
          configId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPretargetingconfigsAccountIdConfigId: t.procedure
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
          accountId: Schema.String,
          configId: Schema.String,
          billingId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
            }),
          ),
          configName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the config. Must be unique. Required for all requests.',
            }),
          ),
          creativeType: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
            }),
          ),
          dimensions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                height: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Height in pixels.' }),
                ),
                width: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Width in pixels.' }),
                ),
              }),
            ).annotate({
              description:
                'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
            }),
          ),
          excludedContentLabels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
            }),
          ),
          excludedGeoCriteriaIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these geo criteria ids will not match.',
            }),
          ),
          excludedPlacements: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                token: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The type of the placement.' }),
                ),
              }),
            ).annotate({
              description: 'Requests containing any of these placements will not match.',
            }),
          ),
          excludedUserLists: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these users list ids will not match.',
            }),
          ),
          excludedVerticals: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
            }),
          ),
          geoCriteriaIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these geo criteria ids will match.',
            }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this config is active. Required for all requests.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('adexchangebuyer#pretargetingConfig')),
          ).annotate({
            description: 'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
          }),
          languages: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Request containing any of these language codes will match.',
            }),
          ),
          maximumQps: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
            }),
          ),
          minimumViewabilityDecile: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
            }),
          ),
          mobileCarriers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
            }),
          ),
          mobileDevices: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
            }),
          ),
          mobileOperatingSystemVersions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
            }),
          ),
          placements: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                token: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The type of the placement.' }),
                ),
              }),
            ).annotate({ description: 'Requests containing any of these placements will match.' }),
          ),
          platforms: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
            }),
          ),
          supportedCreativeAttributes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
            }),
          ),
          userIdentifierDataRequired: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
            }),
          ),
          userLists: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these user list ids will match.',
            }),
          ),
          vendorTypes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
            }),
          ),
          verticals: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Requests containing any of these vertical ids will match.',
            }),
          ),
          videoPlayerSizes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                aspectRatio: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                  }),
                ),
                minHeight: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The minimum player height in pixels. Leave this field blank to match any player height.',
                  }),
                ),
                minWidth: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The minimum player width in pixels. Leave this field blank to match any player width.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Video requests satisfying any of these player size constraints will match.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PretargetingConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
