import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure.output(ApiCoreDtoAccountingUserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccount: t.procedure
    .input(ApiCoreDtoAccountingUserSchema)
    .output(ApiCoreDtoAccountingUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountDomainwhitelist: t.procedure
    .input(z.object({ offset: z.int32().exactOptional(), limit: z.int32().exactOptional() }))
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingDomainWhitelistEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountDomainwhitelist: t.procedure
    .input(ApiCoreDtoAccountingDomainWhitelistEntrySchema)
    .output(ApiCoreDtoAccountingDomainWhitelistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountDomainwhitelistWhitelistId: t.procedure
    .input(z.object({ whitelistId: z.string() }))
    .output(ApiCoreDtoAccountingDomainWhitelistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountGuests: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        textSearch: z.string().exactOptional(),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountGuests: t.procedure
    .input(ApiCoreDtoAccountingGuestSchema)
    .output(ApiCoreDtoAccountingGuestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountGuestsCount: t.procedure
    .input(z.object({ textSearch: z.string().exactOptional() }))
    .output(ApiCoreResponsesCountResponceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountGuestsGuestId: t.procedure
    .input(
      z.object({
        guestId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ApiCoreDtoAccountingGuestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountGuestsGuestId: t.procedure
    .input(
      z.object({
        guestId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountGuestsGuestId: t.procedure
    .input(
      z.object({
        guestId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ApiCoreResponsesEntityUriSystemInt64Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountGuestsGuestIdPermissions: t.procedure
    .input(
      z.object({
        guestId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        entityType: z.enum(['datapoint', 'group']).exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        type: z.enum(['r', 'w']).exactOptional(),
        entityId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoGrantsGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountGuestsGuestIdPermissionsCount: t.procedure
    .input(
      z.object({
        guestId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        entityType: z.enum(['datapoint', 'group']).exactOptional(),
        type: z.enum(['r', 'w']).exactOptional(),
        entityId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(ApiCoreResponsesCountResponceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountGuestsGuestIdTypePermissionsPatch: t.procedure
    .input(
      z.object({
        guestId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountGuestsGuestIdTypePermissionsPatch: t.procedure
    .input(
      z.object({
        guestId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountIpblacklist: t.procedure
    .input(z.object({ offset: z.int32().exactOptional(), limit: z.int32().exactOptional() }))
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAccountingIpBlacklistEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountIpblacklist: t.procedure
    .input(ApiCoreDtoAccountingIpBlacklistEntrySchema)
    .output(ApiCoreDtoAccountingIpBlacklistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountIpblacklistBlacklistId: t.procedure
    .input(z.object({ blacklistId: z.string() }))
    .output(ApiCoreDtoAccountingIpBlacklistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountPlan: t.procedure.output(ApiCoreDtoAccountingPlanSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
