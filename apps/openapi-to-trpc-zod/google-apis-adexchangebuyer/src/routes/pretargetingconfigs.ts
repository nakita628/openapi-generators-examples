import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PretargetingConfigListSchema, PretargetingConfigSchema } from '../components'

const t = initTRPC.create()

export const pretargetingconfigsRouter = t.router({
  getPretargetingconfigsAccountId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
      }),
    )
    .output(PretargetingConfigListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPretargetingconfigsAccountId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        billingId: z
          .string()
          .meta({
            description:
              'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
          })
          .exactOptional(),
        configId: z
          .string()
          .meta({
            description:
              'The config id; generated automatically. Leave this field blank for insert requests.',
          })
          .exactOptional(),
        configName: z
          .string()
          .meta({
            description: 'The name of the config. Must be unique. Required for all requests.',
          })
          .exactOptional(),
        creativeType: z
          .array(z.string())
          .meta({
            description:
              'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
          })
          .exactOptional(),
        dimensions: z
          .array(
            z.object({
              height: z.string().meta({ description: 'Height in pixels.' }).exactOptional(),
              width: z.string().meta({ description: 'Width in pixels.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
          })
          .exactOptional(),
        excludedContentLabels: z
          .array(z.string())
          .meta({
            description:
              'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
          })
          .exactOptional(),
        excludedGeoCriteriaIds: z
          .array(z.string())
          .meta({
            description: 'Requests containing any of these geo criteria ids will not match.',
          })
          .exactOptional(),
        excludedPlacements: z
          .array(
            z.object({
              token: z
                .string()
                .meta({
                  description:
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Requests containing any of these placements will not match.' })
          .exactOptional(),
        excludedUserLists: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these users list ids will not match.' })
          .exactOptional(),
        excludedVerticals: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
          })
          .exactOptional(),
        geoCriteriaIds: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these geo criteria ids will match.' })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({ description: 'Whether this config is active. Required for all requests.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#pretargetingConfig')
          .meta({
            description: 'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
          })
          .exactOptional(),
        languages: z
          .array(z.string())
          .meta({ description: 'Request containing any of these language codes will match.' })
          .exactOptional(),
        maximumQps: z
          .string()
          .meta({
            description:
              'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
          })
          .exactOptional(),
        minimumViewabilityDecile: z
          .int32()
          .meta({
            description:
              'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
          })
          .exactOptional(),
        mobileCarriers: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
          })
          .exactOptional(),
        mobileDevices: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
          })
          .exactOptional(),
        mobileOperatingSystemVersions: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
          })
          .exactOptional(),
        placements: z
          .array(
            z.object({
              token: z
                .string()
                .meta({
                  description:
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Requests containing any of these placements will match.' })
          .exactOptional(),
        platforms: z
          .array(z.string())
          .meta({
            description:
              'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
          })
          .exactOptional(),
        supportedCreativeAttributes: z
          .array(z.string())
          .meta({
            description:
              'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
          })
          .exactOptional(),
        userIdentifierDataRequired: z
          .array(z.string())
          .meta({
            description:
              "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
          })
          .exactOptional(),
        userLists: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these user list ids will match.' })
          .exactOptional(),
        vendorTypes: z
          .array(z.string())
          .meta({
            description:
              'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
          })
          .exactOptional(),
        verticals: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these vertical ids will match.' })
          .exactOptional(),
        videoPlayerSizes: z
          .array(
            z.object({
              aspectRatio: z
                .string()
                .meta({
                  description:
                    'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                })
                .exactOptional(),
              minHeight: z
                .string()
                .meta({
                  description:
                    'The minimum player height in pixels. Leave this field blank to match any player height.',
                })
                .exactOptional(),
              minWidth: z
                .string()
                .meta({
                  description:
                    'The minimum player width in pixels. Leave this field blank to match any player width.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Video requests satisfying any of these player size constraints will match.',
          })
          .exactOptional(),
      }),
    )
    .output(PretargetingConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPretargetingconfigsAccountIdConfigId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        configId: z.string(),
      }),
    )
    .output(PretargetingConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPretargetingconfigsAccountIdConfigId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        configId: z.string(),
        billingId: z
          .string()
          .meta({
            description:
              'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
          })
          .exactOptional(),
        configName: z
          .string()
          .meta({
            description: 'The name of the config. Must be unique. Required for all requests.',
          })
          .exactOptional(),
        creativeType: z
          .array(z.string())
          .meta({
            description:
              'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
          })
          .exactOptional(),
        dimensions: z
          .array(
            z.object({
              height: z.string().meta({ description: 'Height in pixels.' }).exactOptional(),
              width: z.string().meta({ description: 'Width in pixels.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
          })
          .exactOptional(),
        excludedContentLabels: z
          .array(z.string())
          .meta({
            description:
              'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
          })
          .exactOptional(),
        excludedGeoCriteriaIds: z
          .array(z.string())
          .meta({
            description: 'Requests containing any of these geo criteria ids will not match.',
          })
          .exactOptional(),
        excludedPlacements: z
          .array(
            z.object({
              token: z
                .string()
                .meta({
                  description:
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Requests containing any of these placements will not match.' })
          .exactOptional(),
        excludedUserLists: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these users list ids will not match.' })
          .exactOptional(),
        excludedVerticals: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
          })
          .exactOptional(),
        geoCriteriaIds: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these geo criteria ids will match.' })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({ description: 'Whether this config is active. Required for all requests.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#pretargetingConfig')
          .meta({
            description: 'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
          })
          .exactOptional(),
        languages: z
          .array(z.string())
          .meta({ description: 'Request containing any of these language codes will match.' })
          .exactOptional(),
        maximumQps: z
          .string()
          .meta({
            description:
              'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
          })
          .exactOptional(),
        minimumViewabilityDecile: z
          .int32()
          .meta({
            description:
              'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
          })
          .exactOptional(),
        mobileCarriers: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
          })
          .exactOptional(),
        mobileDevices: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
          })
          .exactOptional(),
        mobileOperatingSystemVersions: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
          })
          .exactOptional(),
        placements: z
          .array(
            z.object({
              token: z
                .string()
                .meta({
                  description:
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Requests containing any of these placements will match.' })
          .exactOptional(),
        platforms: z
          .array(z.string())
          .meta({
            description:
              'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
          })
          .exactOptional(),
        supportedCreativeAttributes: z
          .array(z.string())
          .meta({
            description:
              'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
          })
          .exactOptional(),
        userIdentifierDataRequired: z
          .array(z.string())
          .meta({
            description:
              "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
          })
          .exactOptional(),
        userLists: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these user list ids will match.' })
          .exactOptional(),
        vendorTypes: z
          .array(z.string())
          .meta({
            description:
              'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
          })
          .exactOptional(),
        verticals: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these vertical ids will match.' })
          .exactOptional(),
        videoPlayerSizes: z
          .array(
            z.object({
              aspectRatio: z
                .string()
                .meta({
                  description:
                    'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                })
                .exactOptional(),
              minHeight: z
                .string()
                .meta({
                  description:
                    'The minimum player height in pixels. Leave this field blank to match any player height.',
                })
                .exactOptional(),
              minWidth: z
                .string()
                .meta({
                  description:
                    'The minimum player width in pixels. Leave this field blank to match any player width.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Video requests satisfying any of these player size constraints will match.',
          })
          .exactOptional(),
      }),
    )
    .output(PretargetingConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePretargetingconfigsAccountIdConfigId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        configId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPretargetingconfigsAccountIdConfigId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        accountId: z.string(),
        configId: z.string(),
        billingId: z
          .string()
          .meta({
            description:
              'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
          })
          .exactOptional(),
        configName: z
          .string()
          .meta({
            description: 'The name of the config. Must be unique. Required for all requests.',
          })
          .exactOptional(),
        creativeType: z
          .array(z.string())
          .meta({
            description:
              'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
          })
          .exactOptional(),
        dimensions: z
          .array(
            z.object({
              height: z.string().meta({ description: 'Height in pixels.' }).exactOptional(),
              width: z.string().meta({ description: 'Width in pixels.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
          })
          .exactOptional(),
        excludedContentLabels: z
          .array(z.string())
          .meta({
            description:
              'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
          })
          .exactOptional(),
        excludedGeoCriteriaIds: z
          .array(z.string())
          .meta({
            description: 'Requests containing any of these geo criteria ids will not match.',
          })
          .exactOptional(),
        excludedPlacements: z
          .array(
            z.object({
              token: z
                .string()
                .meta({
                  description:
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Requests containing any of these placements will not match.' })
          .exactOptional(),
        excludedUserLists: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these users list ids will not match.' })
          .exactOptional(),
        excludedVerticals: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
          })
          .exactOptional(),
        geoCriteriaIds: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these geo criteria ids will match.' })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({ description: 'Whether this config is active. Required for all requests.' })
          .exactOptional(),
        kind: z
          .string()
          .default('adexchangebuyer#pretargetingConfig')
          .meta({
            description: 'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
          })
          .exactOptional(),
        languages: z
          .array(z.string())
          .meta({ description: 'Request containing any of these language codes will match.' })
          .exactOptional(),
        maximumQps: z
          .string()
          .meta({
            description:
              'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
          })
          .exactOptional(),
        minimumViewabilityDecile: z
          .int32()
          .meta({
            description:
              'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
          })
          .exactOptional(),
        mobileCarriers: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
          })
          .exactOptional(),
        mobileDevices: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
          })
          .exactOptional(),
        mobileOperatingSystemVersions: z
          .array(z.string())
          .meta({
            description:
              'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
          })
          .exactOptional(),
        placements: z
          .array(
            z.object({
              token: z
                .string()
                .meta({
                  description:
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                })
                .exactOptional(),
              type: z.string().meta({ description: 'The type of the placement.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Requests containing any of these placements will match.' })
          .exactOptional(),
        platforms: z
          .array(z.string())
          .meta({
            description:
              'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
          })
          .exactOptional(),
        supportedCreativeAttributes: z
          .array(z.string())
          .meta({
            description:
              'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
          })
          .exactOptional(),
        userIdentifierDataRequired: z
          .array(z.string())
          .meta({
            description:
              "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
          })
          .exactOptional(),
        userLists: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these user list ids will match.' })
          .exactOptional(),
        vendorTypes: z
          .array(z.string())
          .meta({
            description:
              'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
          })
          .exactOptional(),
        verticals: z
          .array(z.string())
          .meta({ description: 'Requests containing any of these vertical ids will match.' })
          .exactOptional(),
        videoPlayerSizes: z
          .array(
            z.object({
              aspectRatio: z
                .string()
                .meta({
                  description:
                    'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                })
                .exactOptional(),
              minHeight: z
                .string()
                .meta({
                  description:
                    'The minimum player height in pixels. Leave this field blank to match any player height.',
                })
                .exactOptional(),
              minWidth: z
                .string()
                .meta({
                  description:
                    'The minimum player width in pixels. Leave this field blank to match any player width.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Video requests satisfying any of these player size constraints will match.',
          })
          .exactOptional(),
      }),
    )
    .output(PretargetingConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
