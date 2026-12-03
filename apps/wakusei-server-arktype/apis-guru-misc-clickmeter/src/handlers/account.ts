import { os } from '@orpc/server'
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
  ApiCoreDtoGrantsGrantSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../components'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['Account'],
    summary: 'Retrieve current account data',
  })
  .output(ApiCoreDtoAccountingUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccount = os
  .route({
    method: 'POST',
    path: '/account',
    tags: ['Account'],
    summary: 'Update current account data',
  })
  .input(ApiCoreDtoAccountingUserSchema)
  .output(ApiCoreDtoAccountingUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountDomainwhitelist = os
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
  .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountDomainwhitelist = os
  .route({
    method: 'POST',
    path: '/account/domainwhitelist',
    tags: ['Account'],
    summary: 'Create an domain entry',
  })
  .input(ApiCoreDtoAccountingDomainWhitelistEntrySchema)
  .output(ApiCoreDtoAccountingDomainWhitelistEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountDomainwhitelistWhitelistId = os
  .route({
    method: 'DELETE',
    path: '/account/domainwhitelist/{whitelistId}',
    tags: ['Account'],
    summary: 'Delete an domain entry',
  })
  .input(type({ whitelistId: type('string') }))
  .output(ApiCoreDtoAccountingDomainWhitelistEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountGuests = os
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
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountGuests = os
  .route({ method: 'POST', path: '/account/guests', tags: ['Account'], summary: 'Create a guest' })
  .input(ApiCoreDtoAccountingGuestSchema)
  .output(ApiCoreDtoAccountingGuestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountGuestsCount = os
  .route({
    method: 'GET',
    path: '/account/guests/count',
    tags: ['Account'],
    summary: 'Retrieve count of guests',
  })
  .input(type({ 'textSearch?': type('string') }))
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountGuestsGuestId = os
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
  .output(ApiCoreDtoAccountingGuestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountGuestsGuestId = os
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
  .output(ApiCoreDtoAccountingGuestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountGuestsGuestId = os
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
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountGuestsGuestIdPermissions = os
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
  .output(ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountGuestsGuestIdPermissionsCount = os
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
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountGuestsGuestIdTypePermissionsPatch = os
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
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountGuestsGuestIdTypePermissionsPatch = os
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
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountIpblacklist = os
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
  .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountIpblacklist = os
  .route({
    method: 'POST',
    path: '/account/ipblacklist',
    tags: ['Account'],
    summary: 'Create an ip blacklist entry',
  })
  .input(ApiCoreDtoAccountingIpBlacklistEntrySchema)
  .output(ApiCoreDtoAccountingIpBlacklistEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountIpblacklistBlacklistId = os
  .route({
    method: 'DELETE',
    path: '/account/ipblacklist/{blacklistId}',
    tags: ['Account'],
    summary: 'Delete an ip blacklist entry',
  })
  .input(type({ blacklistId: type('string') }))
  .output(ApiCoreDtoAccountingIpBlacklistEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountPlan = os
  .route({
    method: 'GET',
    path: '/account/plan',
    tags: ['Account'],
    summary: 'Retrieve current account plan',
  })
  .output(ApiCoreDtoAccountingPlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
