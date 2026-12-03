import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .input(type({ whitelistId: type('string') }))
    .output(ApiCoreDtoAccountingDomainWhitelistEntrySchema),
  getAccountGuests: oc
    .route({
      method: 'GET',
      path: '/account/guests',
      tags: ['Account'],
      summary: 'Retrieve list of a guest',
    })
    .input(
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortBy?': type('string'),
        'sortDirection?': type("'asc' | 'desc'"),
        'textSearch?': type('string'),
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
    .input(type({ 'textSearch?': type('string') }))
    .output(ApiCoreResponsesCountResponceSchema),
  getAccountGuestsGuestId: oc
    .route({
      method: 'GET',
      path: '/account/guests/{guestId}',
      tags: ['Account'],
      summary: 'Retrieve a guest',
    })
    .input(
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'apiKey?': type('string'),
        'conversionOptions?': ApiCoreDtoAccountingConversionOptionsSchema,
        'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'currentGrant?': ApiCoreDtoGrantsGrantSchema,
        'dateFormat?': type('string'),
        'decimalSeparator?': type('string'),
        'email?': type('string'),
        'extendedGrants?': ApiCoreDtoAccountingExtendedGrantsSchema,
        'groupGrants?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'hitOptions?': ApiCoreDtoAccountingHitOptionsSchema,
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'key?': type('string'),
        'language?': type('string'),
        'loginCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string'),
        'notes?': type('string'),
        'numberGroupSeparator?': type('string'),
        'password?': type('string'),
        'timeFormat?': type("'AmPm' | 'H24'"),
        'timeZone?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'timeframeMinDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'timezonename?': type('string'),
        'tlGrants?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tpGrants?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'userName?': type('string'),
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
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'entityType?': type("'datapoint' | 'group'"),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'type?': type("'r' | 'w'"),
        'entityId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'entityType?': type("'datapoint' | 'group'"),
        'type?': type("'r' | 'w'"),
        'entityId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        type: type("'datapoint' | 'group'"),
        'Action?': type('string'),
        'Id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Verb?': type('string'),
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
      type({
        guestId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        type: type("'datapoint' | 'group'"),
        'Action?': type('string'),
        'Id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Verb?': type('string'),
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .input(type({ blacklistId: type('string') }))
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
      type({
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onlyFavorites?': type('string'),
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
      type({
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'groupBy?': type("'week' | 'month'"),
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
      type({
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'status?': type("'deleted' | 'active'"),
        'sortBy?': type('string'),
        'sortDirection?': type("'asc' | 'desc'"),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'textSearch?': type('string'),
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
      type({
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        type: type("'tp' | 'tl'"),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
        'tag?': type('string'),
        'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': type('string'),
        'sortDirection?': type("'asc' | 'desc'"),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'groupId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'textSearch?': type('string'),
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
      type({
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'status?': type("'deleted' | 'active'"),
        'tag?': type('string'),
        'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': type('string'),
        'sortDirection?': type("'asc' | 'desc'"),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'textSearch?': type('string'),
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
      type({
        'group?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'datapoint?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'conversion?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filter?': type("'' | 'spiders' | 'uniques' | 'nonuniques' | 'conversions'"),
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'status?': type("'deleted' | 'active'"),
        'textSearch?': type('string'),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'status?': type("'deleted' | 'active'"),
        'groupBy?': type("'week' | 'month'"),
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
      type({
        'status?': type("'deleted' | 'active'"),
        'textSearch?': type('string'),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        conversionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        conversionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'code?': type('string'),
        'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'deleted?': type('boolean'),
        'description?': type('string'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string'),
        'protocol?': type("'Http' | 'Https'"),
        'value?': type('number'),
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
      type({
        conversionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        conversionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'tag?': type('string'),
        'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        conversionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'groupBy?': type("'week' | 'month'"),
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
      type({
        conversionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'type?': type("'tp' | 'tl'"),
        'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
        'tags?': type('string'),
        'textSearch?': type('string'),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        conversionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'PatchRequests?': type(ApiCoreRequestsPatchBodySchema).array(),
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
      type({
        conversionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'type?': type('string'),
        'status?': type('string'),
        'tags?': type('string'),
        'textSearch?': type('string'),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        conversionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Action?': type('string'),
        'Id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ReplaceId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        conversionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeframe: type(
          "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string'),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'filter?': type("'spiders' | 'uniques' | 'nonuniques' | 'conversions'"),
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
      type({
        conversionId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Text?': type('string'),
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'type?': type("'tp' | 'tl'"),
        'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
        'tags?': type('string'),
        'textSearch?': type('string'),
        'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': type('string'),
        'sortDirection?': type("'asc' | 'desc'"),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'type?': type("'tp' | 'tl'"),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
        'tag?': type('string'),
        'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        type: type("'tp' | 'tl'"),
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
        'tag?': type('string'),
        'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'groupBy?': type("'week' | 'month'"),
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
      type({
        'type?': type("'tp' | 'tl'"),
        'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
        'tags?': type('string'),
        'textSearch?': type('string'),
        'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'encodeIp?': type('boolean'),
        'fifthConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fifthConversionName?': type('string'),
        'firstConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'firstConversionName?': type('string'),
        'fourthConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fourthConversionName?': type('string'),
        'groupId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'groupName?': type('string'),
        'isPublic?': type('boolean'),
        'isSecured?': type('boolean'),
        'lightTracking?': type('boolean'),
        'name?': type('string'),
        'notes?': type('string'),
        'preferred?': type('boolean'),
        'redirectOnly?': type('boolean'),
        'secondConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'secondConversionName?': type('string'),
        'status?': type("'Active' | 'Paused' | 'Abuse' | 'Deleted'"),
        'tags?': type(ApiCoreDtoTagsTagSchema).array(),
        'thirdConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'thirdConversionName?': type('string'),
        'title?': type('string'),
        'trackingCode?': type('string'),
        'type?': type("'TrackingLink' | 'TrackingPixel'"),
        'typeTL?': ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
        'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
        'writePermited?': type('boolean'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'groupBy?': type("'week' | 'month'"),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeframe: type(
          "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string'),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'filter?': type("'spiders' | 'uniques' | 'nonuniques' | 'conversions'"),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Text?': type('string'),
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'type?': type("'system' | 'go' | 'personal' | 'dedicated'"),
        'name?': type('string'),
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
      type({
        'type?': type("'system' | 'go' | 'personal' | 'dedicated'"),
        'name?': type('string'),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  getDomainsId: oc
    .route({ method: 'GET', path: '/domains/{id}', tags: ['Domains'], summary: 'Get a domain' })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ApiCoreDtoDomainsDomainSchema),
  postDomainsId: oc
    .route({ method: 'POST', path: '/domains/{id}', tags: ['Domains'], summary: 'Update a domain' })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'custom404?': type('string'),
        'customHomepage?': type('string'),
        'name?': type('string'),
        'type?': type("'System' | 'Go' | 'Dedicated' | 'Personal'"),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'status?': type("'deleted' | 'active'"),
        'tags?': type('string'),
        'textSearch?': type('string'),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
        'write?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': type("'deleted' | 'active'"),
        'tag?': type('string'),
        'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'status?': type('string'),
        'tag?': type('string'),
        'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'groupBy?': type("'deleted' | 'active'"),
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
      type({
        'status?': type("'deleted' | 'active'"),
        'tags?': type('string'),
        'textSearch?': type('string'),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
        'write?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema),
  getGroupsId: oc
    .route({ method: 'GET', path: '/groups/{id}', tags: ['Groups'], summary: 'Get a group' })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ApiCoreDtoGroupsGroupSchema),
  postGroupsId: oc
    .route({ method: 'POST', path: '/groups/{id}', tags: ['Groups'], summary: 'Update a group' })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'deleted?': type('boolean'),
        'isPublic?': type('boolean'),
        'name?': type('string'),
        'notes?': type('string'),
        'preferred?': type('boolean'),
        'redirectOnly?': type('boolean'),
        'tags?': type(ApiCoreDtoTagsTagSchema).array(),
        'writePermited?': type('boolean'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'groupBy?': type("'week' | 'month'"),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeFrame: type(
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        ),
        'type?': type("'tp' | 'tl'"),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'status?': type("'deleted' | 'active'"),
        'tag?': type('string'),
        'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': type('string'),
        'sortDirection?': type("'asc' | 'desc'"),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'textSearch?': type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'type?': type("'tp' | 'tl'"),
        'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
        'tags?': type('string'),
        'textSearch?': type('string'),
        'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': type('string'),
        'sortDirection?': type("'asc' | 'desc'"),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'encodeIp?': type('boolean'),
        'fifthConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fifthConversionName?': type('string'),
        'firstConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'firstConversionName?': type('string'),
        'fourthConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fourthConversionName?': type('string'),
        'groupId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'groupName?': type('string'),
        'isPublic?': type('boolean'),
        'isSecured?': type('boolean'),
        'lightTracking?': type('boolean'),
        'name?': type('string'),
        'notes?': type('string'),
        'preferred?': type('boolean'),
        'redirectOnly?': type('boolean'),
        'secondConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'secondConversionName?': type('string'),
        'status?': type("'Active' | 'Paused' | 'Abuse' | 'Deleted'"),
        'tags?': type(ApiCoreDtoTagsTagSchema).array(),
        'thirdConversionId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'thirdConversionName?': type('string'),
        'title?': type('string'),
        'trackingCode?': type('string'),
        'type?': type("'TrackingLink' | 'TrackingPixel'"),
        'typeTL?': ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
        'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
        'writePermited?': type('boolean'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'type?': type("'tp' | 'tl'"),
        'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
        'tags?': type('string'),
        'textSearch?': type('string'),
        'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        timeframe: type(
          "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string'),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'filter?': type("'spiders' | 'uniques' | 'nonuniques' | 'conversions'"),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Text?': type('string'),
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
      type({
        timeframe: type(
          "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': type('string'),
        'fromDay?': type('string'),
        'toDay?': type('string'),
        'filter?': type("'spiders' | 'uniques' | 'nonuniques' | 'conversions'"),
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string'),
        'script?': type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
        'tags?': type('string'),
        'textSearch?': type('string'),
        'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': type('string'),
        'sortDirection?': type("'asc' | 'desc'"),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
        'tags?': type('string'),
        'textSearch?': type('string'),
        'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': type('string'),
        'datapoints?': type('string'),
        'groups?': type('string'),
        'type?': type("'tp' | 'tl' | 'dp' | 'gr'"),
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
      type({
        'name?': type('string'),
        'datapoints?': type('string'),
        'groups?': type('string'),
        'type?': type("'tp' | 'tl' | 'dp' | 'gr'"),
      }),
    )
    .output(SystemObjectSchema),
  getTagsTagId: oc
    .route({ method: 'GET', path: '/tags/{tagId}', tags: ['Tags'], summary: 'Retrieve a tag' })
    .input(
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ApiCoreDtoTagsTagSchema),
  deleteTagsTagId: oc
    .route({ method: 'DELETE', path: '/tags/{tagId}', tags: ['Tags'], summary: 'Delete a tag' })
    .input(
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'type?': type("'tp' | 'tl'"),
        'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
        'textSearch?': type('string'),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'type?': type("'tp' | 'tl'"),
        'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
        'textSearch?': type('string'),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Action?': type('string'),
        'Id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'status?': type("'deleted' | 'active'"),
        'textSearch?': type('string'),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'status?': type("'deleted' | 'active'"),
        'textSearch?': type('string'),
        'createdAfter?': type('string'),
        'createdBefore?': type('string'),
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Action?': type('string'),
        'Id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'Text?': type('string'),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema),
}
