import { os } from '@orpc/server'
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .input(z.object({ whitelistId: z.string() }))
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sortBy: z.string().exactOptional(),
      sortDirection: z.enum(['asc', 'desc']).exactOptional(),
      textSearch: z.string().exactOptional(),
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
  .input(z.object({ textSearch: z.string().exactOptional() }))
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountGuestsGuestId = os
  .route({
    method: 'GET',
    path: '/account/guests/{guestId}',
    tags: ['Account'],
    summary: 'Retrieve a guest',
  })
  .input(z.object({ guestId: z.coerce.bigint().pipe(z.int64()) }))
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
  .output(ApiCoreDtoAccountingGuestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountGuestsGuestId = os
  .route({
    method: 'DELETE',
    path: '/account/guests/{guestId}',
    tags: ['Account'],
    summary: 'Delete a guest',
  })
  .input(z.object({ guestId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      guestId: z.coerce.bigint().pipe(z.int64()),
      entityType: z.enum(['datapoint', 'group']).exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      type: z.enum(['r', 'w']).exactOptional(),
      entityId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    z.object({
      guestId: z.coerce.bigint().pipe(z.int64()),
      entityType: z.enum(['datapoint', 'group']).exactOptional(),
      type: z.enum(['r', 'w']).exactOptional(),
      entityId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
  .input(z.object({ blacklistId: z.string() }))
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
