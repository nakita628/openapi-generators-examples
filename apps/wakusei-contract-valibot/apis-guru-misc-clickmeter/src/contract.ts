import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ApiCoreDtoAccountingConversionOptionsSchema,
  ApiCoreDtoAccountingDomainWhitelistEntrySchema,
  ApiCoreDtoAccountingExtendedGrantsSchema,
  ApiCoreDtoAccountingGuestSchema,
  ApiCoreDtoAccountingHitOptionsSchema,
  ApiCoreDtoAccountingIpBlacklistEntrySchema,
  ApiCoreDtoAccountingPlanSchema,
  ApiCoreDtoAccountingUserSchema,
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
  ApiCoreDtoClickStreamHitListPageSchema,
  ApiCoreDtoConversionsConversionSchema,
  ApiCoreDtoDatapointsDatapointSchema,
  ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
  ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
  ApiCoreDtoDomainsDomainSchema,
  ApiCoreDtoGrantsGrantSchema,
  ApiCoreDtoGroupsGroupSchema,
  ApiCoreDtoRetargetingRetargetingScriptSchema,
  ApiCoreDtoTagsTagSchema,
  ApiCoreRequestsDatapointsBatchSchema,
  ApiCoreRequestsDeleteBatchSchema,
  ApiCoreRequestsPatchBodySchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
  SystemObjectSchema,
} from './components'

export const contract = {
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account',
      tags: ['Account'],
      summary: 'Retrieve current account data',
    })
    .output(ApiCoreDtoAccountingUserSchema),
  postAccount: oc
    .route({
      method: 'POST',
      path: '/account',
      tags: ['Account'],
      summary: 'Update current account data',
    })
    .input(ApiCoreDtoAccountingUserSchema)
    .output(ApiCoreDtoAccountingUserSchema),
  getAccountDomainwhitelist: oc
    .route({
      method: 'GET',
      path: '/account/domainwhitelist',
      tags: ['Account'],
      summary: 'Retrieve list of a domains allowed to redirect in DDU mode',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema),
  postAccountDomainwhitelist: oc
    .route({
      method: 'POST',
      path: '/account/domainwhitelist',
      tags: ['Account'],
      summary: 'Create an domain entry',
    })
    .input(ApiCoreDtoAccountingDomainWhitelistEntrySchema)
    .output(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
  deleteAccountDomainwhitelistWhitelistId: oc
    .route({
      method: 'DELETE',
      path: '/account/domainwhitelist/{whitelistId}',
      tags: ['Account'],
      summary: 'Delete an domain entry',
    })
    .input(v.object({ whitelistId: v.string() }))
    .output(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
  getAccountGuests: oc
    .route({
      method: 'GET',
      path: '/account/guests',
      tags: ['Account'],
      summary: 'Retrieve list of a guest',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sortBy: v.optional(v.string()),
        sortDirection: v.optional(v.picklist(['asc', 'desc'])),
        textSearch: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema),
  postAccountGuests: oc
    .route({
      method: 'POST',
      path: '/account/guests',
      tags: ['Account'],
      summary: 'Create a guest',
    })
    .input(ApiCoreDtoAccountingGuestSchema)
    .output(ApiCoreDtoAccountingGuestSchema),
  getAccountGuestsCount: oc
    .route({
      method: 'GET',
      path: '/account/guests/count',
      tags: ['Account'],
      summary: 'Retrieve count of guests',
    })
    .input(v.object({ textSearch: v.optional(v.string()) }))
    .output(ApiCoreResponsesCountResponceSchema),
  getAccountGuestsGuestId: oc
    .route({
      method: 'GET',
      path: '/account/guests/{guestId}',
      tags: ['Account'],
      summary: 'Retrieve a guest',
    })
    .input(
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreDtoAccountingGuestSchema),
  postAccountGuestsGuestId: oc
    .route({
      method: 'POST',
      path: '/account/guests/{guestId}',
      tags: ['Account'],
      summary: 'Update a guest',
    })
    .input(
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        apiKey: v.optional(v.string()),
        conversionOptions: v.optional(ApiCoreDtoAccountingConversionOptionsSchema),
        creationDate: v.optional(
          v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
        ),
        currentGrant: v.optional(ApiCoreDtoGrantsGrantSchema),
        dateFormat: v.optional(v.string()),
        decimalSeparator: v.optional(v.string()),
        email: v.optional(v.string()),
        extendedGrants: v.optional(ApiCoreDtoAccountingExtendedGrantsSchema),
        groupGrants: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        hitOptions: v.optional(ApiCoreDtoAccountingHitOptionsSchema),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        key: v.optional(v.string()),
        language: v.optional(v.string()),
        loginCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        name: v.optional(v.string()),
        notes: v.optional(v.string()),
        numberGroupSeparator: v.optional(v.string()),
        password: v.optional(v.string()),
        timeFormat: v.optional(v.picklist(['AmPm', 'H24'])),
        timeZone: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        timeframeMinDate: v.optional(
          v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
        ),
        timezonename: v.optional(v.string()),
        tlGrants: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        tpGrants: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        userName: v.optional(v.string()),
      }),
    )
    .output(ApiCoreDtoAccountingGuestSchema),
  deleteAccountGuestsGuestId: oc
    .route({
      method: 'DELETE',
      path: '/account/guests/{guestId}',
      tags: ['Account'],
      summary: 'Delete a guest',
    })
    .input(
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getAccountGuestsGuestIdPermissions: oc
    .route({
      method: 'GET',
      path: '/account/guests/{guestId}/permissions',
      tags: ['Account'],
      summary: 'Retrieve permissions for a guest',
    })
    .input(
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        entityType: v.optional(v.picklist(['datapoint', 'group'])),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        type: v.optional(v.picklist(['r', 'w'])),
        entityId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema),
  getAccountGuestsGuestIdPermissionsCount: oc
    .route({
      method: 'GET',
      path: '/account/guests/{guestId}/permissions/count',
      tags: ['Account'],
      summary: 'Retrieve count of the permissions for a guest',
    })
    .input(
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        entityType: v.optional(v.picklist(['datapoint', 'group'])),
        type: v.optional(v.picklist(['r', 'w'])),
        entityId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  postAccountGuestsGuestIdTypePermissionsPatch: oc
    .route({
      method: 'POST',
      path: '/account/guests/{guestId}/{type}/permissions/patch',
      tags: ['Account'],
      summary: 'Change the permission on a shared object',
    })
    .input(
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        type: v.picklist(['datapoint', 'group']),
        Action: v.optional(v.string()),
        Id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        Verb: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  putAccountGuestsGuestIdTypePermissionsPatch: oc
    .route({
      method: 'PUT',
      path: '/account/guests/{guestId}/{type}/permissions/patch',
      tags: ['Account'],
      summary: 'Change the permission on a shared object',
    })
    .input(
      v.object({
        guestId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        type: v.picklist(['datapoint', 'group']),
        Action: v.optional(v.string()),
        Id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        Verb: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getAccountIpblacklist: oc
    .route({
      method: 'GET',
      path: '/account/ipblacklist',
      tags: ['Account'],
      summary: 'Retrieve list of a ip to exclude from event tracking',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema),
  postAccountIpblacklist: oc
    .route({
      method: 'POST',
      path: '/account/ipblacklist',
      tags: ['Account'],
      summary: 'Create an ip blacklist entry',
    })
    .input(ApiCoreDtoAccountingIpBlacklistEntrySchema)
    .output(ApiCoreDtoAccountingIpBlacklistEntrySchema),
  deleteAccountIpblacklistBlacklistId: oc
    .route({
      method: 'DELETE',
      path: '/account/ipblacklist/{blacklistId}',
      tags: ['Account'],
      summary: 'Delete an ip blacklist entry',
    })
    .input(v.object({ blacklistId: v.string() }))
    .output(ApiCoreDtoAccountingIpBlacklistEntrySchema),
  getAccountPlan: oc
    .route({
      method: 'GET',
      path: '/account/plan',
      tags: ['Account'],
      summary: 'Retrieve current account plan',
    })
    .output(ApiCoreDtoAccountingPlanSchema),
  getAggregated: oc
    .route({
      method: 'GET',
      path: '/aggregated',
      tags: ['Aggregated'],
      summary: 'Retrieve statistics about this customer for a timeframe',
    })
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        hourly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        onlyFavorites: v.optional(v.string()),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedResultSchema),
  getAggregatedList: oc
    .route({
      method: 'GET',
      path: '/aggregated/list',
      tags: ['Aggregated'],
      summary:
        'Retrieve statistics about this customer for a timeframe grouped by some temporal entity (day/week/month)',
    })
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        groupBy: v.optional(v.picklist(['week', 'month'])),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema),
  getAggregatedSummaryConversions: oc
    .route({
      method: 'GET',
      path: '/aggregated/summary/conversions',
      tags: ['Aggregated'],
      summary:
        'Retrieve statistics about a subset of conversions for a timeframe with conversions data',
    })
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        status: v.optional(v.picklist(['deleted', 'active'])),
        sortBy: v.optional(v.string()),
        sortDirection: v.optional(v.picklist(['asc', 'desc'])),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        textSearch: v.optional(v.string()),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
  getAggregatedSummaryDatapoints: oc
    .route({
      method: 'GET',
      path: '/aggregated/summary/datapoints',
      tags: ['Aggregated'],
      summary:
        'Retrieve statistics about a subset of datapoints for a timeframe with datapoints data',
    })
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        type: v.picklist(['tp', 'tl']),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
        tag: v.optional(v.string()),
        favourite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sortBy: v.optional(v.string()),
        sortDirection: v.optional(v.picklist(['asc', 'desc'])),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        groupId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        textSearch: v.optional(v.string()),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
  getAggregatedSummaryGroups: oc
    .route({
      method: 'GET',
      path: '/aggregated/summary/groups',
      tags: ['Aggregated'],
      summary: 'Retrieve statistics about a subset of groups for a timeframe with groups data',
    })
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        status: v.optional(v.picklist(['deleted', 'active'])),
        tag: v.optional(v.string()),
        favourite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sortBy: v.optional(v.string()),
        sortDirection: v.optional(v.picklist(['asc', 'desc'])),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        textSearch: v.optional(v.string()),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
  getClickstream: oc
    .route({
      method: 'GET',
      path: '/clickstream',
      tags: ['ClickStream'],
      summary: 'Retrieve the latest list of events of this account. Limited to last 100.',
    })
    .input(
      v.object({
        group: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        datapoint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        conversion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        filter: v.optional(v.picklist(['', 'spiders', 'uniques', 'nonuniques', 'conversions'])),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema),
  getConversions: oc
    .route({
      method: 'GET',
      path: '/conversions',
      tags: ['Conversions'],
      summary: 'Retrieve a list of conversions',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        status: v.optional(v.picklist(['deleted', 'active'])),
        textSearch: v.optional(v.string()),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema),
  postConversions: oc
    .route({
      method: 'POST',
      path: '/conversions',
      tags: ['Conversions'],
      summary: 'Create a conversion',
    })
    .input(ApiCoreDtoConversionsConversionSchema)
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getConversionsAggregatedList: oc
    .route({
      method: 'GET',
      path: '/conversions/aggregated/list',
      tags: ['Conversions'],
      summary:
        'Retrieve statistics about this customer for a timeframe related to a subset of conversions grouped by some temporal entity (day/week/month)',
    })
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        status: v.optional(v.picklist(['deleted', 'active'])),
        groupBy: v.optional(v.picklist(['week', 'month'])),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema),
  getConversionsCount: oc
    .route({
      method: 'GET',
      path: '/conversions/count',
      tags: ['Conversions'],
      summary: 'Retrieve a count of conversions',
    })
    .input(
      v.object({
        status: v.optional(v.picklist(['deleted', 'active'])),
        textSearch: v.optional(v.string()),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  getConversionsConversionId: oc
    .route({
      method: 'GET',
      path: '/conversions/{conversionId}',
      tags: ['Conversions'],
      summary: 'Retrieve conversion specified by id',
    })
    .input(
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreDtoConversionsConversionSchema),
  postConversionsConversionId: oc
    .route({
      method: 'POST',
      path: '/conversions/{conversionId}',
      tags: ['Conversions'],
      summary: 'Update conversion specified by id',
    })
    .input(
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        code: v.optional(v.string()),
        creationDate: v.optional(
          v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
        ),
        deleted: v.optional(v.boolean()),
        description: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        name: v.optional(v.string()),
        protocol: v.optional(v.picklist(['Http', 'Https'])),
        value: v.optional(v.number()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  deleteConversionsConversionId: oc
    .route({
      method: 'DELETE',
      path: '/conversions/{conversionId}',
      tags: ['Conversions'],
      summary: 'Delete conversion specified by id',
    })
    .input(
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getConversionsConversionIdAggregated: oc
    .route({
      method: 'GET',
      path: '/conversions/{conversionId}/aggregated',
      tags: ['Conversions'],
      summary: 'Retrieve statistics about this conversion for a timeframe',
    })
    .input(
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        tag: v.optional(v.string()),
        favourite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hourly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedResultSchema),
  getConversionsConversionIdAggregatedList: oc
    .route({
      method: 'GET',
      path: '/conversions/{conversionId}/aggregated/list',
      tags: ['Conversions'],
      summary:
        'Retrieve statistics about this conversion for a timeframe grouped by some temporal entity (day/week/month)',
    })
    .input(
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        groupBy: v.optional(v.picklist(['week', 'month'])),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema),
  getConversionsConversionIdDatapoints: oc
    .route({
      method: 'GET',
      path: '/conversions/{conversionId}/datapoints',
      tags: ['Conversions'],
      summary: 'Retrieve a list of datapoints connected to this conversion',
    })
    .input(
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        type: v.optional(v.picklist(['tp', 'tl'])),
        status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
        tags: v.optional(v.string()),
        textSearch: v.optional(v.string()),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema),
  putConversionsConversionIdDatapointsBatchPatch: oc
    .route({
      method: 'PUT',
      path: '/conversions/{conversionId}/datapoints/batch/patch',
      tags: ['Conversions'],
      summary: 'Modify the association between a conversion and multiple datapoints',
    })
    .input(
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        PatchRequests: v.optional(v.array(ApiCoreRequestsPatchBodySchema)),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getConversionsConversionIdDatapointsCount: oc
    .route({
      method: 'GET',
      path: '/conversions/{conversionId}/datapoints/count',
      tags: ['Conversions'],
      summary: 'Retrieve a count of datapoints connected to this conversion',
    })
    .input(
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        type: v.optional(v.string()),
        status: v.optional(v.string()),
        tags: v.optional(v.string()),
        textSearch: v.optional(v.string()),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  putConversionsConversionIdDatapointsPatch: oc
    .route({
      method: 'PUT',
      path: '/conversions/{conversionId}/datapoints/patch',
      tags: ['Conversions'],
      summary: 'Modify the association between a conversion and a datapoint',
    })
    .input(
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        Action: v.optional(v.string()),
        Id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        ReplaceId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getConversionsConversionIdHits: oc
    .route({
      method: 'GET',
      path: '/conversions/{conversionId}/hits',
      tags: ['Conversions'],
      summary: 'Retrieve the list of events related to this conversion.',
    })
    .input(
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        timeframe: v.picklist([
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'custom',
        ]),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        offset: v.optional(v.string()),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        filter: v.optional(v.picklist(['spiders', 'uniques', 'nonuniques', 'conversions'])),
      }),
    )
    .output(ApiCoreDtoClickStreamHitListPageSchema),
  putConversionsConversionIdNotes: oc
    .route({
      method: 'PUT',
      path: '/conversions/{conversionId}/notes',
      tags: ['Conversions'],
      summary: 'Fast patch the "notes" field of a conversion',
    })
    .input(
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        Text: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getDatapoints: oc
    .route({
      method: 'GET',
      path: '/datapoints',
      tags: ['DataPoints'],
      summary: 'List of all the datapoints associated to the user',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        type: v.optional(v.picklist(['tp', 'tl'])),
        status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
        tags: v.optional(v.string()),
        textSearch: v.optional(v.string()),
        onlyFavorites: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sortBy: v.optional(v.string()),
        sortDirection: v.optional(v.picklist(['asc', 'desc'])),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema),
  postDatapoints: oc
    .route({
      method: 'POST',
      path: '/datapoints',
      tags: ['DataPoints'],
      summary: 'Create a datapoint',
    })
    .input(ApiCoreDtoDatapointsDatapointSchema)
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getDatapointsAggregated: oc
    .route({
      method: 'GET',
      path: '/datapoints/aggregated',
      tags: ['DataPoints'],
      summary: 'Retrieve statistics about this customer for a timeframe by groups',
    })
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        type: v.optional(v.picklist(['tp', 'tl'])),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        hourly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
        tag: v.optional(v.string()),
        favourite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedResultSchema),
  getDatapointsAggregatedList: oc
    .route({
      method: 'GET',
      path: '/datapoints/aggregated/list',
      tags: ['DataPoints'],
      summary:
        'Retrieve statistics about all datapoints of this customer for a timeframe grouped by some temporal entity (day/week/month)',
    })
    .input(
      v.object({
        type: v.picklist(['tp', 'tl']),
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
        tag: v.optional(v.string()),
        favourite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        groupBy: v.optional(v.picklist(['week', 'month'])),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema),
  postDatapointsBatch: oc
    .route({
      method: 'POST',
      path: '/datapoints/batch',
      tags: ['DataPoints'],
      summary: 'Update multiple datapoints',
    })
    .input(ApiCoreRequestsDatapointsBatchSchema)
    .output(ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema),
  putDatapointsBatch: oc
    .route({
      method: 'PUT',
      path: '/datapoints/batch',
      tags: ['DataPoints'],
      summary: 'Create multiple datapoints',
    })
    .input(ApiCoreRequestsDatapointsBatchSchema)
    .output(ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema),
  deleteDatapointsBatch: oc
    .route({
      method: 'DELETE',
      path: '/datapoints/batch',
      tags: ['DataPoints'],
      summary: 'Delete multiple datapoints',
    })
    .input(ApiCoreRequestsDeleteBatchSchema)
    .output(ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema),
  getDatapointsCount: oc
    .route({
      method: 'GET',
      path: '/datapoints/count',
      tags: ['DataPoints'],
      summary: 'Count the datapoints associated to the user',
    })
    .input(
      v.object({
        type: v.optional(v.picklist(['tp', 'tl'])),
        status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
        tags: v.optional(v.string()),
        textSearch: v.optional(v.string()),
        onlyFavorites: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  getDatapointsId: oc
    .route({
      method: 'GET',
      path: '/datapoints/{id}',
      tags: ['DataPoints'],
      summary: 'Get a datapoint',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreDtoDatapointsDatapointSchema),
  postDatapointsId: oc
    .route({
      method: 'POST',
      path: '/datapoints/{id}',
      tags: ['DataPoints'],
      summary: 'Update a datapoint',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        creationDate: v.optional(
          v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
        ),
        encodeIp: v.optional(v.boolean()),
        fifthConversionId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        fifthConversionName: v.optional(v.string()),
        firstConversionId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        firstConversionName: v.optional(v.string()),
        fourthConversionId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        fourthConversionName: v.optional(v.string()),
        groupId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        groupName: v.optional(v.string()),
        isPublic: v.optional(v.boolean()),
        isSecured: v.optional(v.boolean()),
        lightTracking: v.optional(v.boolean()),
        name: v.optional(v.string()),
        notes: v.optional(v.string()),
        preferred: v.optional(v.boolean()),
        redirectOnly: v.optional(v.boolean()),
        secondConversionId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        secondConversionName: v.optional(v.string()),
        status: v.optional(v.picklist(['Active', 'Paused', 'Abuse', 'Deleted'])),
        tags: v.optional(v.array(ApiCoreDtoTagsTagSchema)),
        thirdConversionId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        thirdConversionName: v.optional(v.string()),
        title: v.optional(v.string()),
        trackingCode: v.optional(v.string()),
        type: v.optional(v.picklist(['TrackingLink', 'TrackingPixel'])),
        typeTL: v.optional(ApiCoreDtoDatapointsTrackingLinkSpecificsSchema),
        typeTP: v.optional(ApiCoreDtoDatapointsTrackingPixelSpecificsSchema),
        writePermited: v.optional(v.boolean()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  deleteDatapointsId: oc
    .route({
      method: 'DELETE',
      path: '/datapoints/{id}',
      tags: ['DataPoints'],
      summary: 'Delete a datapoint',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getDatapointsIdAggregated: oc
    .route({
      method: 'GET',
      path: '/datapoints/{id}/aggregated',
      tags: ['DataPoints'],
      summary: 'Retrieve statistics about this datapoint for a timeframe',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        hourly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedResultSchema),
  getDatapointsIdAggregatedList: oc
    .route({
      method: 'GET',
      path: '/datapoints/{id}/aggregated/list',
      tags: ['DataPoints'],
      summary:
        'Retrieve statistics about this datapoint for a timeframe grouped by some temporal entity (day/week/month)',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        groupBy: v.optional(v.picklist(['week', 'month'])),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema),
  putDatapointsIdFavourite: oc
    .route({
      method: 'PUT',
      path: '/datapoints/{id}/favourite',
      tags: ['DataPoints'],
      summary: 'Fast switch the "favourite" field of a datapoint',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getDatapointsIdHits: oc
    .route({
      method: 'GET',
      path: '/datapoints/{id}/hits',
      tags: ['DataPoints'],
      summary: 'Retrieve the list of events related to this datapoint.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        timeframe: v.picklist([
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'custom',
        ]),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        offset: v.optional(v.string()),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        filter: v.optional(v.picklist(['spiders', 'uniques', 'nonuniques', 'conversions'])),
      }),
    )
    .output(ApiCoreDtoClickStreamHitListPageSchema),
  putDatapointsIdNotes: oc
    .route({
      method: 'PUT',
      path: '/datapoints/{id}/notes',
      tags: ['DataPoints'],
      summary: 'Fast patch the "notes" field of a datapoint',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        Text: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getDomains: oc
    .route({
      method: 'GET',
      path: '/domains',
      tags: ['Domains'],
      summary: 'Retrieve a list of domains',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        type: v.optional(
          v.optional(v.picklist(['system', 'go', 'personal', 'dedicated']), 'system'),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema),
  postDomains: oc
    .route({ method: 'POST', path: '/domains', tags: ['Domains'], summary: 'Create a domain' })
    .input(ApiCoreDtoDomainsDomainSchema)
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getDomainsCount: oc
    .route({
      method: 'GET',
      path: '/domains/count',
      tags: ['Domains'],
      summary: 'Retrieve count of domains',
    })
    .input(
      v.object({
        type: v.optional(
          v.optional(v.picklist(['system', 'go', 'personal', 'dedicated']), 'system'),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  getDomainsId: oc
    .route({ method: 'GET', path: '/domains/{id}', tags: ['Domains'], summary: 'Get a domain' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreDtoDomainsDomainSchema),
  postDomainsId: oc
    .route({ method: 'POST', path: '/domains/{id}', tags: ['Domains'], summary: 'Update a domain' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        custom404: v.optional(v.string()),
        customHomepage: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(v.picklist(['System', 'Go', 'Dedicated', 'Personal'])),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  deleteDomainsId: oc
    .route({
      method: 'DELETE',
      path: '/domains/{id}',
      tags: ['Domains'],
      summary: 'Delete a domain',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getGroups: oc
    .route({
      method: 'GET',
      path: '/groups',
      tags: ['Groups'],
      summary: 'List of all the groups associated to the user.',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        status: v.optional(v.picklist(['deleted', 'active'])),
        tags: v.optional(v.string()),
        textSearch: v.optional(v.string()),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
        write: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema),
  postGroups: oc
    .route({ method: 'POST', path: '/groups', tags: ['Groups'], summary: 'Create a group' })
    .input(ApiCoreDtoGroupsGroupSchema)
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getGroupsAggregated: oc
    .route({
      method: 'GET',
      path: '/groups/aggregated',
      tags: ['Groups'],
      summary: 'Retrieve statistics about this customer for a timeframe by groups',
    })
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        hourly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        status: v.optional(v.picklist(['deleted', 'active'])),
        tag: v.optional(v.string()),
        favourite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedResultSchema),
  getGroupsAggregatedList: oc
    .route({
      method: 'GET',
      path: '/groups/aggregated/list',
      tags: ['Groups'],
      summary:
        'Retrieve statistics about all groups of this customer for a timeframe grouped by some temporal entity (day/week/month)',
    })
    .input(
      v.object({
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        status: v.optional(v.string()),
        tag: v.optional(v.string()),
        favourite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        groupBy: v.optional(v.picklist(['deleted', 'active'])),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema),
  getGroupsCount: oc
    .route({
      method: 'GET',
      path: '/groups/count',
      tags: ['Groups'],
      summary: 'Count the groups associated to the user.',
    })
    .input(
      v.object({
        status: v.optional(v.picklist(['deleted', 'active'])),
        tags: v.optional(v.string()),
        textSearch: v.optional(v.string()),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
        write: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  getGroupsId: oc
    .route({ method: 'GET', path: '/groups/{id}', tags: ['Groups'], summary: 'Get a group' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreDtoGroupsGroupSchema),
  postGroupsId: oc
    .route({ method: 'POST', path: '/groups/{id}', tags: ['Groups'], summary: 'Update a group' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        creationDate: v.optional(
          v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
        ),
        deleted: v.optional(v.boolean()),
        isPublic: v.optional(v.boolean()),
        name: v.optional(v.string()),
        notes: v.optional(v.string()),
        preferred: v.optional(v.boolean()),
        redirectOnly: v.optional(v.boolean()),
        tags: v.optional(v.array(ApiCoreDtoTagsTagSchema)),
        writePermited: v.optional(v.boolean()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  deleteGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/groups/{id}',
      tags: ['Groups'],
      summary: 'Delete group specified by id',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getGroupsIdAggregated: oc
    .route({
      method: 'GET',
      path: '/groups/{id}/aggregated',
      tags: ['Groups'],
      summary: 'Retrieve statistics about this group for a timeframe',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        hourly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedResultSchema),
  getGroupsIdAggregatedList: oc
    .route({
      method: 'GET',
      path: '/groups/{id}/aggregated/list',
      tags: ['Groups'],
      summary:
        'Retrieve statistics about this group for a timeframe grouped by some temporal entity (day/week/month)',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        groupBy: v.optional(v.picklist(['week', 'month'])),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema),
  getGroupsIdAggregatedSummary: oc
    .route({
      method: 'GET',
      path: '/groups/{id}/aggregated/summary',
      tags: ['Groups'],
      summary:
        'Retrieve statistics about a subset of datapoints for a timeframe with datapoints data',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        timeFrame: v.picklist([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        type: v.optional(v.picklist(['tp', 'tl'])),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        status: v.optional(v.picklist(['deleted', 'active'])),
        tag: v.optional(v.string()),
        favourite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sortBy: v.optional(v.string()),
        sortDirection: v.optional(v.picklist(['asc', 'desc'])),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        textSearch: v.optional(v.string()),
      }),
    )
    .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema),
  getGroupsIdDatapoints: oc
    .route({
      method: 'GET',
      path: '/groups/{id}/datapoints',
      tags: ['Groups'],
      summary: 'List of all the datapoints associated to the user in this group.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        type: v.optional(v.picklist(['tp', 'tl'])),
        status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
        tags: v.optional(v.string()),
        textSearch: v.optional(v.string()),
        onlyFavorites: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sortBy: v.optional(v.string()),
        sortDirection: v.optional(v.picklist(['asc', 'desc'])),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema),
  postGroupsIdDatapoints: oc
    .route({
      method: 'POST',
      path: '/groups/{id}/datapoints',
      tags: ['Groups'],
      summary: 'Create a datapoint in this group',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        creationDate: v.optional(
          v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
        ),
        encodeIp: v.optional(v.boolean()),
        fifthConversionId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        fifthConversionName: v.optional(v.string()),
        firstConversionId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        firstConversionName: v.optional(v.string()),
        fourthConversionId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        fourthConversionName: v.optional(v.string()),
        groupId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        groupName: v.optional(v.string()),
        isPublic: v.optional(v.boolean()),
        isSecured: v.optional(v.boolean()),
        lightTracking: v.optional(v.boolean()),
        name: v.optional(v.string()),
        notes: v.optional(v.string()),
        preferred: v.optional(v.boolean()),
        redirectOnly: v.optional(v.boolean()),
        secondConversionId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        secondConversionName: v.optional(v.string()),
        status: v.optional(v.picklist(['Active', 'Paused', 'Abuse', 'Deleted'])),
        tags: v.optional(v.array(ApiCoreDtoTagsTagSchema)),
        thirdConversionId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        thirdConversionName: v.optional(v.string()),
        title: v.optional(v.string()),
        trackingCode: v.optional(v.string()),
        type: v.optional(v.picklist(['TrackingLink', 'TrackingPixel'])),
        typeTL: v.optional(ApiCoreDtoDatapointsTrackingLinkSpecificsSchema),
        typeTP: v.optional(ApiCoreDtoDatapointsTrackingPixelSpecificsSchema),
        writePermited: v.optional(v.boolean()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getGroupsIdDatapointsCount: oc
    .route({
      method: 'GET',
      path: '/groups/{id}/datapoints/count',
      tags: ['Groups'],
      summary: 'Count the datapoints associated to the user in this group.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        type: v.optional(v.picklist(['tp', 'tl'])),
        status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
        tags: v.optional(v.string()),
        textSearch: v.optional(v.string()),
        onlyFavorites: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  putGroupsIdFavourite: oc
    .route({
      method: 'PUT',
      path: '/groups/{id}/favourite',
      tags: ['Groups'],
      summary: 'Fast switch the "favourite" field of a group',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getGroupsIdHits: oc
    .route({
      method: 'GET',
      path: '/groups/{id}/hits',
      tags: ['Groups'],
      summary: 'Retrieve the list of events related to this group.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        timeframe: v.picklist([
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'custom',
        ]),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        offset: v.optional(v.string()),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        filter: v.optional(v.picklist(['spiders', 'uniques', 'nonuniques', 'conversions'])),
      }),
    )
    .output(ApiCoreDtoClickStreamHitListPageSchema),
  putGroupsIdNotes: oc
    .route({
      method: 'PUT',
      path: '/groups/{id}/notes',
      tags: ['Groups'],
      summary: 'Fast patch the "notes" field of a group',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        Text: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getHits: oc
    .route({
      method: 'GET',
      path: '/hits',
      tags: ['Hits'],
      summary: 'Retrieve the list of events related to this account.',
    })
    .input(
      v.object({
        timeframe: v.picklist([
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'custom',
        ]),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        offset: v.optional(v.string()),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        filter: v.optional(v.picklist(['spiders', 'uniques', 'nonuniques', 'conversions'])),
      }),
    )
    .output(ApiCoreDtoClickStreamHitListPageSchema),
  getMe: oc
    .route({ method: 'GET', path: '/me', tags: ['Me'], summary: 'Retrieve current account data' })
    .output(ApiCoreDtoAccountingUserSchema),
  getMePlan: oc
    .route({
      method: 'GET',
      path: '/me/plan',
      tags: ['Me'],
      summary: 'Retrieve current account plan',
    })
    .output(ApiCoreDtoAccountingPlanSchema),
  getRetargeting: oc
    .route({
      method: 'GET',
      path: '/retargeting',
      tags: ['Retargeting'],
      summary: 'List of all the retargeting scripts associated to the user',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema),
  postRetargeting: oc
    .route({
      method: 'POST',
      path: '/retargeting',
      tags: ['Retargeting'],
      summary: 'Creates a retargeting script',
    })
    .input(ApiCoreDtoRetargetingRetargetingScriptSchema)
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getRetargetingCount: oc
    .route({
      method: 'GET',
      path: '/retargeting/count',
      tags: ['Retargeting'],
      summary: 'Retrieve count of retargeting scripts',
    })
    .output(ApiCoreResponsesCountResponceSchema),
  getRetargetingId: oc
    .route({
      method: 'GET',
      path: '/retargeting/{id}',
      tags: ['Retargeting'],
      summary: 'Get a retargeting script object',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreDtoRetargetingRetargetingScriptSchema),
  postRetargetingId: oc
    .route({
      method: 'POST',
      path: '/retargeting/{id}',
      tags: ['Retargeting'],
      summary: 'Updates a retargeting script',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(v.string()),
        script: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  deleteRetargetingId: oc
    .route({
      method: 'DELETE',
      path: '/retargeting/{id}',
      tags: ['Retargeting'],
      summary: 'Deletes a retargeting script (and remove associations)',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getRetargetingIdDatapoints: oc
    .route({
      method: 'GET',
      path: '/retargeting/{id}/datapoints',
      tags: ['Retargeting'],
      summary: 'List of all the datapoints associated to the retargeting script.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
        tags: v.optional(v.string()),
        textSearch: v.optional(v.string()),
        onlyFavorites: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sortBy: v.optional(v.string()),
        sortDirection: v.optional(v.picklist(['asc', 'desc'])),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema),
  getRetargetingIdDatapointsCount: oc
    .route({
      method: 'GET',
      path: '/retargeting/{id}/datapoints/count',
      tags: ['Retargeting'],
      summary: 'Count the datapoints associated to the retargeting script.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
        tags: v.optional(v.string()),
        textSearch: v.optional(v.string()),
        onlyFavorites: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['Tags'],
      summary: 'List of all the groups associated to the user filtered by this tag.',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        name: v.optional(v.string()),
        datapoints: v.optional(v.string()),
        groups: v.optional(v.string()),
        type: v.optional(v.picklist(['tp', 'tl', 'dp', 'gr'])),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema),
  postTags: oc
    .route({ method: 'POST', path: '/tags', tags: ['Tags'], summary: 'Create a tag' })
    .input(ApiCoreDtoTagsTagSchema)
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getTagsCount: oc
    .route({
      method: 'GET',
      path: '/tags/count',
      tags: ['Tags'],
      summary: 'List of all the groups associated to the user filtered by this tag.',
    })
    .input(
      v.object({
        name: v.optional(v.string()),
        datapoints: v.optional(v.string()),
        groups: v.optional(v.string()),
        type: v.optional(v.picklist(['tp', 'tl', 'dp', 'gr'])),
      }),
    )
    .output(SystemObjectSchema),
  getTagsTagId: oc
    .route({ method: 'GET', path: '/tags/{tagId}', tags: ['Tags'], summary: 'Retrieve a tag' })
    .input(
      v.object({
        tagId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreDtoTagsTagSchema),
  deleteTagsTagId: oc
    .route({ method: 'DELETE', path: '/tags/{tagId}', tags: ['Tags'], summary: 'Delete a tag' })
    .input(
      v.object({
        tagId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(SystemObjectSchema),
  getTagsTagIdDatapoints: oc
    .route({
      method: 'GET',
      path: '/tags/{tagId}/datapoints',
      tags: ['Tags'],
      summary: 'List of all the datapoints associated to the user filtered by this tag',
    })
    .input(
      v.object({
        tagId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        type: v.optional(v.picklist(['tp', 'tl'])),
        status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
        textSearch: v.optional(v.string()),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema),
  deleteTagsTagIdDatapoints: oc
    .route({
      method: 'DELETE',
      path: '/tags/{tagId}/datapoints',
      tags: ['Tags'],
      summary: 'Delete the association of this tag with all datapoints',
    })
    .input(
      v.object({
        tagId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getTagsTagIdDatapointsCount: oc
    .route({
      method: 'GET',
      path: '/tags/{tagId}/datapoints/count',
      tags: ['Tags'],
      summary: 'Count the datapoints associated to the user filtered by this tag',
    })
    .input(
      v.object({
        tagId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        type: v.optional(v.picklist(['tp', 'tl'])),
        status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
        textSearch: v.optional(v.string()),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  putTagsTagIdDatapointsPatch: oc
    .route({
      method: 'PUT',
      path: '/tags/{tagId}/datapoints/patch',
      tags: ['Tags'],
      summary: 'Associate/Deassociate a tag with a datapoint',
    })
    .input(
      v.object({
        tagId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        Action: v.optional(v.string()),
        Id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getTagsTagIdGroups: oc
    .route({
      method: 'GET',
      path: '/tags/{tagId}/groups',
      tags: ['Tags'],
      summary: 'List of all the groups associated to the user filtered by this tag.',
    })
    .input(
      v.object({
        tagId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        status: v.optional(v.picklist(['deleted', 'active'])),
        textSearch: v.optional(v.string()),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema),
  deleteTagsTagIdGroups: oc
    .route({
      method: 'DELETE',
      path: '/tags/{tagId}/groups',
      tags: ['Tags'],
      summary: 'Delete the association of this tag with all groups',
    })
    .input(
      v.object({
        tagId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getTagsTagIdGroupsCount: oc
    .route({
      method: 'GET',
      path: '/tags/{tagId}/groups/count',
      tags: ['Tags'],
      summary: 'Count the groups associated to the user filtered by this tag',
    })
    .input(
      v.object({
        tagId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        status: v.optional(v.picklist(['deleted', 'active'])),
        textSearch: v.optional(v.string()),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  putTagsTagIdGroupsPatch: oc
    .route({
      method: 'PUT',
      path: '/tags/{tagId}/groups/patch',
      tags: ['Tags'],
      summary: 'Associate/Deassociate a tag with a group',
    })
    .input(
      v.object({
        tagId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        Action: v.optional(v.string()),
        Id: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  putTagsTagIdName: oc
    .route({
      method: 'PUT',
      path: '/tags/{tagId}/name',
      tags: ['Tags'],
      summary: 'Fast patch a tag name',
    })
    .input(
      v.object({
        tagId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        Text: v.optional(v.string()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
}
