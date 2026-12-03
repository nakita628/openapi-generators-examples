import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
    .input(z.object({ whitelistId: z.string() }))
    .output(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
  getAccountGuests: oc
    .route({
      method: 'GET',
      path: '/account/guests',
      tags: ['Account'],
      summary: 'Retrieve list of a guest',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        textSearch: z.string().exactOptional(),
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
    .input(z.object({ textSearch: z.string().exactOptional() }))
    .output(ApiCoreResponsesCountResponceSchema),
  getAccountGuestsGuestId: oc
    .route({
      method: 'GET',
      path: '/account/guests/{guestId}',
      tags: ['Account'],
      summary: 'Retrieve a guest',
    })
    .input(z.object({ guestId: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreDtoAccountingGuestSchema),
  postAccountGuestsGuestId: oc
    .route({
      method: 'POST',
      path: '/account/guests/{guestId}',
      tags: ['Account'],
      summary: 'Update a guest',
    })
    .input(
      z.object({
        guestId: z.coerce.bigint().pipe(z.int64()),
        apiKey: z.string().exactOptional(),
        conversionOptions: ApiCoreDtoAccountingConversionOptionsSchema.exactOptional(),
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        currentGrant: ApiCoreDtoGrantsGrantSchema.exactOptional(),
        dateFormat: z.string().exactOptional(),
        decimalSeparator: z.string().exactOptional(),
        email: z.string().exactOptional(),
        extendedGrants: ApiCoreDtoAccountingExtendedGrantsSchema.exactOptional(),
        groupGrants: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        hitOptions: ApiCoreDtoAccountingHitOptionsSchema.exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        key: z.string().exactOptional(),
        language: z.string().exactOptional(),
        loginCount: z.int32().exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        numberGroupSeparator: z.string().exactOptional(),
        password: z.string().exactOptional(),
        timeFormat: z.enum(['AmPm', 'H24']).exactOptional(),
        timeZone: z.int32().exactOptional(),
        timeframeMinDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        timezonename: z.string().exactOptional(),
        tlGrants: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        tpGrants: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        userName: z.string().exactOptional(),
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
    .input(z.object({ guestId: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getAccountGuestsGuestIdPermissions: oc
    .route({
      method: 'GET',
      path: '/account/guests/{guestId}/permissions',
      tags: ['Account'],
      summary: 'Retrieve permissions for a guest',
    })
    .input(
      z.object({
        guestId: z.coerce.bigint().pipe(z.int64()),
        entityType: z.enum(['datapoint', 'group']).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z.enum(['r', 'w']).exactOptional(),
        entityId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({
        guestId: z.coerce.bigint().pipe(z.int64()),
        entityType: z.enum(['datapoint', 'group']).exactOptional(),
        type: z.enum(['r', 'w']).exactOptional(),
        entityId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({
        guestId: z.coerce.bigint().pipe(z.int64()),
        type: z.enum(['datapoint', 'group']),
        Action: z.string().exactOptional(),
        Id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        Verb: z.string().exactOptional(),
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
      z.object({
        guestId: z.coerce.bigint().pipe(z.int64()),
        type: z.enum(['datapoint', 'group']),
        Action: z.string().exactOptional(),
        Id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        Verb: z.string().exactOptional(),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
    .input(z.object({ blacklistId: z.string() }))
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
      z.object({
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        hourly: z.stringbool().exactOptional(),
        onlyFavorites: z.string().exactOptional(),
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
      z.object({
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        groupBy: z.enum(['week', 'month']).exactOptional(),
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
      z.object({
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        status: z.enum(['deleted', 'active']).exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        textSearch: z.string().exactOptional(),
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
      z.object({
        timeFrame: z.enum([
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
        type: z.enum(['tp', 'tl']),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.stringbool().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        groupId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        textSearch: z.string().exactOptional(),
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
      z.object({
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        status: z.enum(['deleted', 'active']).exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.stringbool().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        textSearch: z.string().exactOptional(),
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
      z.object({
        group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        datapoint: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        conversion: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        filter: z.enum(['', 'spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        status: z.enum(['deleted', 'active']).exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
      z.object({
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        status: z.enum(['deleted', 'active']).exactOptional(),
        groupBy: z.enum(['week', 'month']).exactOptional(),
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
      z.object({
        status: z.enum(['deleted', 'active']).exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
    .input(z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreDtoConversionsConversionSchema),
  postConversionsConversionId: oc
    .route({
      method: 'POST',
      path: '/conversions/{conversionId}',
      tags: ['Conversions'],
      summary: 'Update conversion specified by id',
    })
    .input(
      z.object({
        conversionId: z.coerce.bigint().pipe(z.int64()),
        code: z.string().exactOptional(),
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        deleted: z.boolean().exactOptional(),
        description: z.string().exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.enum(['Http', 'Https']).exactOptional(),
        value: z.number().exactOptional(),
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
    .input(z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getConversionsConversionIdAggregated: oc
    .route({
      method: 'GET',
      path: '/conversions/{conversionId}/aggregated',
      tags: ['Conversions'],
      summary: 'Retrieve statistics about this conversion for a timeframe',
    })
    .input(
      z.object({
        conversionId: z.coerce.bigint().pipe(z.int64()),
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.stringbool().exactOptional(),
        hourly: z.stringbool().exactOptional(),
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
      z.object({
        conversionId: z.coerce.bigint().pipe(z.int64()),
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        groupBy: z.enum(['week', 'month']).exactOptional(),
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
      z.object({
        conversionId: z.coerce.bigint().pipe(z.int64()),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
      z.object({
        conversionId: z.coerce.bigint().pipe(z.int64()),
        PatchRequests: z.array(ApiCoreRequestsPatchBodySchema).exactOptional(),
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
      z.object({
        conversionId: z.coerce.bigint().pipe(z.int64()),
        type: z.string().exactOptional(),
        status: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
      z.object({
        conversionId: z.coerce.bigint().pipe(z.int64()),
        Action: z.string().exactOptional(),
        Id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        ReplaceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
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
      z.object({
        conversionId: z.coerce.bigint().pipe(z.int64()),
        timeframe: z.enum([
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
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
      z.object({
        conversionId: z.coerce.bigint().pipe(z.int64()),
        Text: z.string().exactOptional(),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.stringbool().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
      z.object({
        timeFrame: z.enum([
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
        type: z.enum(['tp', 'tl']).exactOptional(),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        hourly: z.stringbool().exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.stringbool().exactOptional(),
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
      z.object({
        type: z.enum(['tp', 'tl']),
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.stringbool().exactOptional(),
        groupBy: z.enum(['week', 'month']).exactOptional(),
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
      z.object({
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.stringbool().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreDtoDatapointsDatapointSchema),
  postDatapointsId: oc
    .route({
      method: 'POST',
      path: '/datapoints/{id}',
      tags: ['DataPoints'],
      summary: 'Update a datapoint',
    })
    .input(
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        encodeIp: z.boolean().exactOptional(),
        fifthConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fifthConversionName: z.string().exactOptional(),
        firstConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        firstConversionName: z.string().exactOptional(),
        fourthConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fourthConversionName: z.string().exactOptional(),
        groupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        groupName: z.string().exactOptional(),
        isPublic: z.boolean().exactOptional(),
        isSecured: z.boolean().exactOptional(),
        lightTracking: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        preferred: z.boolean().exactOptional(),
        redirectOnly: z.boolean().exactOptional(),
        secondConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        secondConversionName: z.string().exactOptional(),
        status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
        tags: z.array(ApiCoreDtoTagsTagSchema).exactOptional(),
        thirdConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        thirdConversionName: z.string().exactOptional(),
        title: z.string().exactOptional(),
        trackingCode: z.string().exactOptional(),
        type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
        typeTL: ApiCoreDtoDatapointsTrackingLinkSpecificsSchema.exactOptional(),
        typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
        writePermited: z.boolean().exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getDatapointsIdAggregated: oc
    .route({
      method: 'GET',
      path: '/datapoints/{id}/aggregated',
      tags: ['DataPoints'],
      summary: 'Retrieve statistics about this datapoint for a timeframe',
    })
    .input(
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        hourly: z.stringbool().exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        groupBy: z.enum(['week', 'month']).exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getDatapointsIdHits: oc
    .route({
      method: 'GET',
      path: '/datapoints/{id}/hits',
      tags: ['DataPoints'],
      summary: 'Retrieve the list of events related to this datapoint.',
    })
    .input(
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        timeframe: z.enum([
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), Text: z.string().exactOptional() }))
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getDomains: oc
    .route({
      method: 'GET',
      path: '/domains',
      tags: ['Domains'],
      summary: 'Retrieve a list of domains',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z.enum(['system', 'go', 'personal', 'dedicated']).default('system').exactOptional(),
        name: z.string().exactOptional(),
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
      z.object({
        type: z.enum(['system', 'go', 'personal', 'dedicated']).default('system').exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  getDomainsId: oc
    .route({ method: 'GET', path: '/domains/{id}', tags: ['Domains'], summary: 'Get a domain' })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreDtoDomainsDomainSchema),
  postDomainsId: oc
    .route({ method: 'POST', path: '/domains/{id}', tags: ['Domains'], summary: 'Update a domain' })
    .input(
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        custom404: z.string().exactOptional(),
        customHomepage: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.enum(['System', 'Go', 'Dedicated', 'Personal']).exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getGroups: oc
    .route({
      method: 'GET',
      path: '/groups',
      tags: ['Groups'],
      summary: 'List of all the groups associated to the user.',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        status: z.enum(['deleted', 'active']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
        write: z.stringbool().exactOptional(),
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
      z.object({
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        hourly: z.stringbool().exactOptional(),
        status: z.enum(['deleted', 'active']).exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.stringbool().exactOptional(),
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
      z.object({
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        status: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.stringbool().exactOptional(),
        groupBy: z.enum(['deleted', 'active']).exactOptional(),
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
      z.object({
        status: z.enum(['deleted', 'active']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
        write: z.stringbool().exactOptional(),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  getGroupsId: oc
    .route({ method: 'GET', path: '/groups/{id}', tags: ['Groups'], summary: 'Get a group' })
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreDtoGroupsGroupSchema),
  postGroupsId: oc
    .route({ method: 'POST', path: '/groups/{id}', tags: ['Groups'], summary: 'Update a group' })
    .input(
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        deleted: z.boolean().exactOptional(),
        isPublic: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        preferred: z.boolean().exactOptional(),
        redirectOnly: z.boolean().exactOptional(),
        tags: z.array(ApiCoreDtoTagsTagSchema).exactOptional(),
        writePermited: z.boolean().exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getGroupsIdAggregated: oc
    .route({
      method: 'GET',
      path: '/groups/{id}/aggregated',
      tags: ['Groups'],
      summary: 'Retrieve statistics about this group for a timeframe',
    })
    .input(
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        hourly: z.stringbool().exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        timeFrame: z.enum([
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
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        groupBy: z.enum(['week', 'month']).exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        timeFrame: z.enum([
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
        type: z.enum(['tp', 'tl']).exactOptional(),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        status: z.enum(['deleted', 'active']).exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.stringbool().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        textSearch: z.string().exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.stringbool().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        encodeIp: z.boolean().exactOptional(),
        fifthConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fifthConversionName: z.string().exactOptional(),
        firstConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        firstConversionName: z.string().exactOptional(),
        fourthConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        fourthConversionName: z.string().exactOptional(),
        groupId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        groupName: z.string().exactOptional(),
        isPublic: z.boolean().exactOptional(),
        isSecured: z.boolean().exactOptional(),
        lightTracking: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        preferred: z.boolean().exactOptional(),
        redirectOnly: z.boolean().exactOptional(),
        secondConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        secondConversionName: z.string().exactOptional(),
        status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
        tags: z.array(ApiCoreDtoTagsTagSchema).exactOptional(),
        thirdConversionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        thirdConversionName: z.string().exactOptional(),
        title: z.string().exactOptional(),
        trackingCode: z.string().exactOptional(),
        type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
        typeTL: ApiCoreDtoDatapointsTrackingLinkSpecificsSchema.exactOptional(),
        typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
        writePermited: z.boolean().exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.stringbool().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getGroupsIdHits: oc
    .route({
      method: 'GET',
      path: '/groups/{id}/hits',
      tags: ['Groups'],
      summary: 'Retrieve the list of events related to this group.',
    })
    .input(
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        timeframe: z.enum([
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), Text: z.string().exactOptional() }))
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getHits: oc
    .route({
      method: 'GET',
      path: '/hits',
      tags: ['Hits'],
      summary: 'Retrieve the list of events related to this account.',
    })
    .input(
      z.object({
        timeframe: z.enum([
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreDtoRetargetingRetargetingScriptSchema),
  postRetargetingId: oc
    .route({
      method: 'POST',
      path: '/retargeting/{id}',
      tags: ['Retargeting'],
      summary: 'Updates a retargeting script',
    })
    .input(
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        name: z.string().exactOptional(),
        script: z.string().exactOptional(),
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
    .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getRetargetingIdDatapoints: oc
    .route({
      method: 'GET',
      path: '/retargeting/{id}/datapoints',
      tags: ['Retargeting'],
      summary: 'List of all the datapoints associated to the retargeting script.',
    })
    .input(
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.stringbool().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
      z.object({
        id: z.coerce.bigint().pipe(z.int64()),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.stringbool().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        name: z.string().exactOptional(),
        datapoints: z.string().exactOptional(),
        groups: z.string().exactOptional(),
        type: z.enum(['tp', 'tl', 'dp', 'gr']).exactOptional(),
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
      z.object({
        name: z.string().exactOptional(),
        datapoints: z.string().exactOptional(),
        groups: z.string().exactOptional(),
        type: z.enum(['tp', 'tl', 'dp', 'gr']).exactOptional(),
      }),
    )
    .output(SystemObjectSchema),
  getTagsTagId: oc
    .route({ method: 'GET', path: '/tags/{tagId}', tags: ['Tags'], summary: 'Retrieve a tag' })
    .input(z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreDtoTagsTagSchema),
  deleteTagsTagId: oc
    .route({ method: 'DELETE', path: '/tags/{tagId}', tags: ['Tags'], summary: 'Delete a tag' })
    .input(z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }))
    .output(SystemObjectSchema),
  getTagsTagIdDatapoints: oc
    .route({
      method: 'GET',
      path: '/tags/{tagId}/datapoints',
      tags: ['Tags'],
      summary: 'List of all the datapoints associated to the user filtered by this tag',
    })
    .input(
      z.object({
        tagId: z.coerce.bigint().pipe(z.int64()),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
    .input(z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getTagsTagIdDatapointsCount: oc
    .route({
      method: 'GET',
      path: '/tags/{tagId}/datapoints/count',
      tags: ['Tags'],
      summary: 'Count the datapoints associated to the user filtered by this tag',
    })
    .input(
      z.object({
        tagId: z.coerce.bigint().pipe(z.int64()),
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
      z.object({
        tagId: z.coerce.bigint().pipe(z.int64()),
        Action: z.string().exactOptional(),
        Id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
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
      z.object({
        tagId: z.coerce.bigint().pipe(z.int64()),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        status: z.enum(['deleted', 'active']).exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
    .input(z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }))
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
  getTagsTagIdGroupsCount: oc
    .route({
      method: 'GET',
      path: '/tags/{tagId}/groups/count',
      tags: ['Tags'],
      summary: 'Count the groups associated to the user filtered by this tag',
    })
    .input(
      z.object({
        tagId: z.coerce.bigint().pipe(z.int64()),
        status: z.enum(['deleted', 'active']).exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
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
      z.object({
        tagId: z.coerce.bigint().pipe(z.int64()),
        Action: z.string().exactOptional(),
        Id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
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
    .input(z.object({ tagId: z.coerce.bigint().pipe(z.int64()), Text: z.string().exactOptional() }))
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
}
