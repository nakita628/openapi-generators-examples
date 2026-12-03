import { os } from '@orpc/server'
import * as v from 'valibot'
import { PretargetingConfigListSchema, PretargetingConfigSchema } from '../components'

export const getPretargetingconfigsAccountId = os
  .route({
    method: 'GET',
    path: '/pretargetingconfigs/{accountId}',
    tags: ['pretargetingConfig'],
    description: "Retrieves a list of the authenticated user's pretargeting configurations.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      accountId: v.string(),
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
  .output(PretargetingConfigListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPretargetingconfigsAccountId = os
  .route({
    method: 'POST',
    path: '/pretargetingconfigs/{accountId}',
    tags: ['pretargetingConfig'],
    description: 'Inserts a new pretargeting configuration.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      accountId: v.string(),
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
      billingId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
          ),
        ),
      ),
      configId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The config id; generated automatically. Leave this field blank for insert requests.',
          ),
        ),
      ),
      configName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the config. Must be unique. Required for all requests.'),
        ),
      ),
      creativeType: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
          ),
        ),
      ),
      dimensions: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                height: v.pipe(v.string(), v.description('Height in pixels.')),
                width: v.pipe(v.string(), v.description('Width in pixels.')),
              }),
            ),
          ),
          v.description(
            'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
          ),
        ),
      ),
      excludedContentLabels: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
          ),
        ),
      ),
      excludedGeoCriteriaIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these geo criteria ids will not match.'),
        ),
      ),
      excludedPlacements: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                token: v.pipe(
                  v.string(),
                  v.description(
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                  ),
                ),
                type: v.pipe(v.string(), v.description('The type of the placement.')),
              }),
            ),
          ),
          v.description('Requests containing any of these placements will not match.'),
        ),
      ),
      excludedUserLists: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these users list ids will not match.'),
        ),
      ),
      excludedVerticals: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
          ),
        ),
      ),
      geoCriteriaIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these geo criteria ids will match.'),
        ),
      ),
      isActive: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this config is active. Required for all requests.'),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adexchangebuyer#pretargetingConfig'),
          v.description('The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".'),
        ),
      ),
      languages: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Request containing any of these language codes will match.'),
        ),
      ),
      maximumQps: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
          ),
        ),
      ),
      minimumViewabilityDecile: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
          ),
        ),
      ),
      mobileCarriers: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
          ),
        ),
      ),
      mobileDevices: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
          ),
        ),
      ),
      mobileOperatingSystemVersions: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
          ),
        ),
      ),
      placements: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                token: v.pipe(
                  v.string(),
                  v.description(
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                  ),
                ),
                type: v.pipe(v.string(), v.description('The type of the placement.')),
              }),
            ),
          ),
          v.description('Requests containing any of these placements will match.'),
        ),
      ),
      platforms: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
          ),
        ),
      ),
      supportedCreativeAttributes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
          ),
        ),
      ),
      userIdentifierDataRequired: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
          ),
        ),
      ),
      userLists: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these user list ids will match.'),
        ),
      ),
      vendorTypes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
          ),
        ),
      ),
      verticals: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these vertical ids will match.'),
        ),
      ),
      videoPlayerSizes: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                aspectRatio: v.pipe(
                  v.string(),
                  v.description(
                    'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                  ),
                ),
                minHeight: v.pipe(
                  v.string(),
                  v.description(
                    'The minimum player height in pixels. Leave this field blank to match any player height.',
                  ),
                ),
                minWidth: v.pipe(
                  v.string(),
                  v.description(
                    'The minimum player width in pixels. Leave this field blank to match any player width.',
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Video requests satisfying any of these player size constraints will match.',
          ),
        ),
      ),
    }),
  )
  .output(PretargetingConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPretargetingconfigsAccountIdConfigId = os
  .route({
    method: 'GET',
    path: '/pretargetingconfigs/{accountId}/{configId}',
    tags: ['pretargetingConfig'],
    description: 'Gets a specific pretargeting configuration',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      accountId: v.string(),
      configId: v.string(),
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
  .output(PretargetingConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPretargetingconfigsAccountIdConfigId = os
  .route({
    method: 'PUT',
    path: '/pretargetingconfigs/{accountId}/{configId}',
    tags: ['pretargetingConfig'],
    description: 'Updates an existing pretargeting config.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      accountId: v.string(),
      configId: v.string(),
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
      billingId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
          ),
        ),
      ),
      configName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the config. Must be unique. Required for all requests.'),
        ),
      ),
      creativeType: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
          ),
        ),
      ),
      dimensions: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                height: v.pipe(v.string(), v.description('Height in pixels.')),
                width: v.pipe(v.string(), v.description('Width in pixels.')),
              }),
            ),
          ),
          v.description(
            'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
          ),
        ),
      ),
      excludedContentLabels: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
          ),
        ),
      ),
      excludedGeoCriteriaIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these geo criteria ids will not match.'),
        ),
      ),
      excludedPlacements: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                token: v.pipe(
                  v.string(),
                  v.description(
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                  ),
                ),
                type: v.pipe(v.string(), v.description('The type of the placement.')),
              }),
            ),
          ),
          v.description('Requests containing any of these placements will not match.'),
        ),
      ),
      excludedUserLists: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these users list ids will not match.'),
        ),
      ),
      excludedVerticals: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
          ),
        ),
      ),
      geoCriteriaIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these geo criteria ids will match.'),
        ),
      ),
      isActive: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this config is active. Required for all requests.'),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adexchangebuyer#pretargetingConfig'),
          v.description('The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".'),
        ),
      ),
      languages: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Request containing any of these language codes will match.'),
        ),
      ),
      maximumQps: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
          ),
        ),
      ),
      minimumViewabilityDecile: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
          ),
        ),
      ),
      mobileCarriers: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
          ),
        ),
      ),
      mobileDevices: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
          ),
        ),
      ),
      mobileOperatingSystemVersions: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
          ),
        ),
      ),
      placements: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                token: v.pipe(
                  v.string(),
                  v.description(
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                  ),
                ),
                type: v.pipe(v.string(), v.description('The type of the placement.')),
              }),
            ),
          ),
          v.description('Requests containing any of these placements will match.'),
        ),
      ),
      platforms: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
          ),
        ),
      ),
      supportedCreativeAttributes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
          ),
        ),
      ),
      userIdentifierDataRequired: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
          ),
        ),
      ),
      userLists: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these user list ids will match.'),
        ),
      ),
      vendorTypes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
          ),
        ),
      ),
      verticals: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these vertical ids will match.'),
        ),
      ),
      videoPlayerSizes: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                aspectRatio: v.pipe(
                  v.string(),
                  v.description(
                    'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                  ),
                ),
                minHeight: v.pipe(
                  v.string(),
                  v.description(
                    'The minimum player height in pixels. Leave this field blank to match any player height.',
                  ),
                ),
                minWidth: v.pipe(
                  v.string(),
                  v.description(
                    'The minimum player width in pixels. Leave this field blank to match any player width.',
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Video requests satisfying any of these player size constraints will match.',
          ),
        ),
      ),
    }),
  )
  .output(PretargetingConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePretargetingconfigsAccountIdConfigId = os
  .route({
    method: 'DELETE',
    path: '/pretargetingconfigs/{accountId}/{configId}',
    tags: ['pretargetingConfig'],
    description: 'Deletes an existing pretargeting config.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      accountId: v.string(),
      configId: v.string(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPretargetingconfigsAccountIdConfigId = os
  .route({
    method: 'PATCH',
    path: '/pretargetingconfigs/{accountId}/{configId}',
    tags: ['pretargetingConfig'],
    description: 'Updates an existing pretargeting config. This method supports patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      accountId: v.string(),
      configId: v.string(),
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
      billingId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
          ),
        ),
      ),
      configName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the config. Must be unique. Required for all requests.'),
        ),
      ),
      creativeType: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
          ),
        ),
      ),
      dimensions: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                height: v.pipe(v.string(), v.description('Height in pixels.')),
                width: v.pipe(v.string(), v.description('Width in pixels.')),
              }),
            ),
          ),
          v.description(
            'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
          ),
        ),
      ),
      excludedContentLabels: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
          ),
        ),
      ),
      excludedGeoCriteriaIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these geo criteria ids will not match.'),
        ),
      ),
      excludedPlacements: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                token: v.pipe(
                  v.string(),
                  v.description(
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                  ),
                ),
                type: v.pipe(v.string(), v.description('The type of the placement.')),
              }),
            ),
          ),
          v.description('Requests containing any of these placements will not match.'),
        ),
      ),
      excludedUserLists: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these users list ids will not match.'),
        ),
      ),
      excludedVerticals: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
          ),
        ),
      ),
      geoCriteriaIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these geo criteria ids will match.'),
        ),
      ),
      isActive: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this config is active. Required for all requests.'),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adexchangebuyer#pretargetingConfig'),
          v.description('The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".'),
        ),
      ),
      languages: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Request containing any of these language codes will match.'),
        ),
      ),
      maximumQps: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
          ),
        ),
      ),
      minimumViewabilityDecile: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
          ),
        ),
      ),
      mobileCarriers: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
          ),
        ),
      ),
      mobileDevices: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
          ),
        ),
      ),
      mobileOperatingSystemVersions: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
          ),
        ),
      ),
      placements: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                token: v.pipe(
                  v.string(),
                  v.description(
                    'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
                  ),
                ),
                type: v.pipe(v.string(), v.description('The type of the placement.')),
              }),
            ),
          ),
          v.description('Requests containing any of these placements will match.'),
        ),
      ),
      platforms: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
          ),
        ),
      ),
      supportedCreativeAttributes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
          ),
        ),
      ),
      userIdentifierDataRequired: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
          ),
        ),
      ),
      userLists: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these user list ids will match.'),
        ),
      ),
      vendorTypes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
          ),
        ),
      ),
      verticals: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Requests containing any of these vertical ids will match.'),
        ),
      ),
      videoPlayerSizes: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                aspectRatio: v.pipe(
                  v.string(),
                  v.description(
                    'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
                  ),
                ),
                minHeight: v.pipe(
                  v.string(),
                  v.description(
                    'The minimum player height in pixels. Leave this field blank to match any player height.',
                  ),
                ),
                minWidth: v.pipe(
                  v.string(),
                  v.description(
                    'The minimum player width in pixels. Leave this field blank to match any player width.',
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Video requests satisfying any of these player size constraints will match.',
          ),
        ),
      ),
    }),
  )
  .output(PretargetingConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
