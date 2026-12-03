import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      accountId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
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
    type({
      accountId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'billingId?': type('string').describe(
        'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
      ),
      'configId?': type('string').describe(
        'The config id; generated automatically. Leave this field blank for insert requests.',
      ),
      'configName?': type('string').describe(
        'The name of the config. Must be unique. Required for all requests.',
      ),
      'creativeType?': type('string[]').describe(
        'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
      ),
      'dimensions?': type(
        type({
          'height?': type('string').describe('Height in pixels.'),
          'width?': type('string').describe('Width in pixels.'),
        }),
      )
        .array()
        .describe(
          'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
        ),
      'excludedContentLabels?': type('string[]').describe(
        'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
      ),
      'excludedGeoCriteriaIds?': type('string[]').describe(
        'Requests containing any of these geo criteria ids will not match.',
      ),
      'excludedPlacements?': type(
        type({
          'token?': type('string').describe(
            'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
          ),
          'type?': type('string').describe('The type of the placement.'),
        }),
      )
        .array()
        .describe('Requests containing any of these placements will not match.'),
      'excludedUserLists?': type('string[]').describe(
        'Requests containing any of these users list ids will not match.',
      ),
      'excludedVerticals?': type('string[]').describe(
        'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
      ),
      'geoCriteriaIds?': type('string[]').describe(
        'Requests containing any of these geo criteria ids will match.',
      ),
      'isActive?': type('boolean').describe(
        'Whether this config is active. Required for all requests.',
      ),
      'kind?': type('string').describe(
        'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
      ),
      'languages?': type('string[]').describe(
        'Request containing any of these language codes will match.',
      ),
      'maximumQps?': type('string').describe(
        'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
      ),
      'minimumViewabilityDecile?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
      ),
      'mobileCarriers?': type('string[]').describe(
        'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
      ),
      'mobileDevices?': type('string[]').describe(
        'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
      ),
      'mobileOperatingSystemVersions?': type('string[]').describe(
        'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
      ),
      'placements?': type(
        type({
          'token?': type('string').describe(
            'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
          ),
          'type?': type('string').describe('The type of the placement.'),
        }),
      )
        .array()
        .describe('Requests containing any of these placements will match.'),
      'platforms?': type('string[]').describe(
        'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
      ),
      'supportedCreativeAttributes?': type('string[]').describe(
        'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
      ),
      'userIdentifierDataRequired?': type('string[]').describe(
        "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
      ),
      'userLists?': type('string[]').describe(
        'Requests containing any of these user list ids will match.',
      ),
      'vendorTypes?': type('string[]').describe(
        'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
      ),
      'verticals?': type('string[]').describe(
        'Requests containing any of these vertical ids will match.',
      ),
      'videoPlayerSizes?': type(
        type({
          'aspectRatio?': type('string').describe(
            'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
          ),
          'minHeight?': type('string').describe(
            'The minimum player height in pixels. Leave this field blank to match any player height.',
          ),
          'minWidth?': type('string').describe(
            'The minimum player width in pixels. Leave this field blank to match any player width.',
          ),
        }),
      )
        .array()
        .describe('Video requests satisfying any of these player size constraints will match.'),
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
    type({
      accountId: type('string'),
      configId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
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
    type({
      accountId: type('string'),
      configId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'billingId?': type('string').describe(
        'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
      ),
      'configName?': type('string').describe(
        'The name of the config. Must be unique. Required for all requests.',
      ),
      'creativeType?': type('string[]').describe(
        'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
      ),
      'dimensions?': type(
        type({
          'height?': type('string').describe('Height in pixels.'),
          'width?': type('string').describe('Width in pixels.'),
        }),
      )
        .array()
        .describe(
          'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
        ),
      'excludedContentLabels?': type('string[]').describe(
        'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
      ),
      'excludedGeoCriteriaIds?': type('string[]').describe(
        'Requests containing any of these geo criteria ids will not match.',
      ),
      'excludedPlacements?': type(
        type({
          'token?': type('string').describe(
            'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
          ),
          'type?': type('string').describe('The type of the placement.'),
        }),
      )
        .array()
        .describe('Requests containing any of these placements will not match.'),
      'excludedUserLists?': type('string[]').describe(
        'Requests containing any of these users list ids will not match.',
      ),
      'excludedVerticals?': type('string[]').describe(
        'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
      ),
      'geoCriteriaIds?': type('string[]').describe(
        'Requests containing any of these geo criteria ids will match.',
      ),
      'isActive?': type('boolean').describe(
        'Whether this config is active. Required for all requests.',
      ),
      'kind?': type('string').describe(
        'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
      ),
      'languages?': type('string[]').describe(
        'Request containing any of these language codes will match.',
      ),
      'maximumQps?': type('string').describe(
        'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
      ),
      'minimumViewabilityDecile?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
      ),
      'mobileCarriers?': type('string[]').describe(
        'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
      ),
      'mobileDevices?': type('string[]').describe(
        'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
      ),
      'mobileOperatingSystemVersions?': type('string[]').describe(
        'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
      ),
      'placements?': type(
        type({
          'token?': type('string').describe(
            'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
          ),
          'type?': type('string').describe('The type of the placement.'),
        }),
      )
        .array()
        .describe('Requests containing any of these placements will match.'),
      'platforms?': type('string[]').describe(
        'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
      ),
      'supportedCreativeAttributes?': type('string[]').describe(
        'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
      ),
      'userIdentifierDataRequired?': type('string[]').describe(
        "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
      ),
      'userLists?': type('string[]').describe(
        'Requests containing any of these user list ids will match.',
      ),
      'vendorTypes?': type('string[]').describe(
        'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
      ),
      'verticals?': type('string[]').describe(
        'Requests containing any of these vertical ids will match.',
      ),
      'videoPlayerSizes?': type(
        type({
          'aspectRatio?': type('string').describe(
            'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
          ),
          'minHeight?': type('string').describe(
            'The minimum player height in pixels. Leave this field blank to match any player height.',
          ),
          'minWidth?': type('string').describe(
            'The minimum player width in pixels. Leave this field blank to match any player width.',
          ),
        }),
      )
        .array()
        .describe('Video requests satisfying any of these player size constraints will match.'),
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
    type({
      accountId: type('string'),
      configId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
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
    type({
      accountId: type('string'),
      configId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'billingId?': type('string').describe(
        'The id for billing purposes, provided for reference. Leave this field blank for insert requests; the id will be generated automatically.',
      ),
      'configName?': type('string').describe(
        'The name of the config. Must be unique. Required for all requests.',
      ),
      'creativeType?': type('string[]').describe(
        'List must contain exactly one of PRETARGETING_CREATIVE_TYPE_HTML or PRETARGETING_CREATIVE_TYPE_VIDEO.',
      ),
      'dimensions?': type(
        type({
          'height?': type('string').describe('Height in pixels.'),
          'width?': type('string').describe('Width in pixels.'),
        }),
      )
        .array()
        .describe(
          'Requests which allow one of these (width, height) pairs will match. All pairs must be supported ad dimensions.',
        ),
      'excludedContentLabels?': type('string[]').describe(
        'Requests with any of these content labels will not match. Values are from content-labels.txt in the downloadable files section.',
      ),
      'excludedGeoCriteriaIds?': type('string[]').describe(
        'Requests containing any of these geo criteria ids will not match.',
      ),
      'excludedPlacements?': type(
        type({
          'token?': type('string').describe(
            'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
          ),
          'type?': type('string').describe('The type of the placement.'),
        }),
      )
        .array()
        .describe('Requests containing any of these placements will not match.'),
      'excludedUserLists?': type('string[]').describe(
        'Requests containing any of these users list ids will not match.',
      ),
      'excludedVerticals?': type('string[]').describe(
        'Requests containing any of these vertical ids will not match. Values are from the publisher-verticals.txt file in the downloadable files section.',
      ),
      'geoCriteriaIds?': type('string[]').describe(
        'Requests containing any of these geo criteria ids will match.',
      ),
      'isActive?': type('boolean').describe(
        'Whether this config is active. Required for all requests.',
      ),
      'kind?': type('string').describe(
        'The kind of the resource, i.e. "adexchangebuyer#pretargetingConfig".',
      ),
      'languages?': type('string[]').describe(
        'Request containing any of these language codes will match.',
      ),
      'maximumQps?': type('string').describe(
        'The maximum QPS allocated to this pretargeting configuration, used for pretargeting-level QPS limits. By default, this is not set, which indicates that there is no QPS limit at the configuration level (a global or account-level limit may still be imposed).',
      ),
      'minimumViewabilityDecile?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Requests where the predicted viewability is below the specified decile will not match. E.g. if the buyer sets this value to 5, requests from slots where the predicted viewability is below 50% will not match. If the predicted viewability is unknown this field will be ignored.',
      ),
      'mobileCarriers?': type('string[]').describe(
        'Requests containing any of these mobile carrier ids will match. Values are from mobile-carriers.csv in the downloadable files section.',
      ),
      'mobileDevices?': type('string[]').describe(
        'Requests containing any of these mobile device ids will match. Values are from mobile-devices.csv in the downloadable files section.',
      ),
      'mobileOperatingSystemVersions?': type('string[]').describe(
        'Requests containing any of these mobile operating system version ids will match. Values are from mobile-os.csv in the downloadable files section.',
      ),
      'placements?': type(
        type({
          'token?': type('string').describe(
            'The value of the placement. Interpretation depends on the placement type, e.g. URL for a site placement, channel name for a channel placement, app id for a mobile app placement.',
          ),
          'type?': type('string').describe('The type of the placement.'),
        }),
      )
        .array()
        .describe('Requests containing any of these placements will match.'),
      'platforms?': type('string[]').describe(
        'Requests matching any of these platforms will match. Possible values are PRETARGETING_PLATFORM_MOBILE, PRETARGETING_PLATFORM_DESKTOP, and PRETARGETING_PLATFORM_TABLET.',
      ),
      'supportedCreativeAttributes?': type('string[]').describe(
        'Creative attributes should be declared here if all creatives corresponding to this pretargeting configuration have that creative attribute. Values are from pretargetable-creative-attributes.txt in the downloadable files section.',
      ),
      'userIdentifierDataRequired?': type('string[]').describe(
        "Requests containing the specified type of user data will match. Possible values are HOSTED_MATCH_DATA, which means the request is cookie-targetable and has a match in the buyer's hosted match table, and COOKIE_OR_IDFA, which means the request has either a targetable cookie or an iOS IDFA.",
      ),
      'userLists?': type('string[]').describe(
        'Requests containing any of these user list ids will match.',
      ),
      'vendorTypes?': type('string[]').describe(
        'Requests that allow any of these vendor ids will match. Values are from vendors.txt in the downloadable files section.',
      ),
      'verticals?': type('string[]').describe(
        'Requests containing any of these vertical ids will match.',
      ),
      'videoPlayerSizes?': type(
        type({
          'aspectRatio?': type('string').describe(
            'The type of aspect ratio. Leave this field blank to match all aspect ratios.',
          ),
          'minHeight?': type('string').describe(
            'The minimum player height in pixels. Leave this field blank to match any player height.',
          ),
          'minWidth?': type('string').describe(
            'The minimum player width in pixels. Leave this field blank to match any player width.',
          ),
        }),
      )
        .array()
        .describe('Video requests satisfying any of these player size constraints will match.'),
    }),
  )
  .output(PretargetingConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
