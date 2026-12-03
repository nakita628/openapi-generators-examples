import { os } from '@orpc/server'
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
  .input(v.object({ whitelistId: v.string() }))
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
  .input(v.object({ textSearch: v.optional(v.string()) }))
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
  .input(v.object({ blacklistId: v.string() }))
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
