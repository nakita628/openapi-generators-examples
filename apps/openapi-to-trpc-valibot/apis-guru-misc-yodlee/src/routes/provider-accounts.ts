import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FieldSchema,
  ProviderAccountDetailResponseSchema,
  ProviderAccountPreferencesSchema,
  ProviderAccountResponseSchema,
  ProviderAccountUserProfileResponseSchema,
  ProvidersDatasetSchema,
  UpdatedProviderAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const providerAccountsRouter = t.router({
  getProviderAccounts: t.procedure
    .input(v.partial(v.object({ include: v.string(), providerIds: v.string() })))
    .output(ProviderAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProviderAccounts: t.procedure
    .input(
      v.object({
        providerAccountIds: v.string(),
        aggregationSource: v.optional(v.picklist(['SYSTEM', 'USER'])),
        consentId: v.optional(
          v.pipe(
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
            v.description(
              'Consent Id generated for the request through POST Consent.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li></ul>',
            ),
          ),
        ),
        dataset: v.optional(v.array(ProvidersDatasetSchema)),
        datasetName: v.optional(
          v.array(v.picklist(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT'])),
        ),
        field: v.array(FieldSchema),
        preferences: v.optional(ProviderAccountPreferencesSchema),
      }),
    )
    .output(UpdatedProviderAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProviderAccountsProfile: t.procedure
    .input(v.partial(v.object({ providerAccountId: v.string() })))
    .output(ProviderAccountUserProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProviderAccountsProviderAccountId: t.procedure
    .input(
      v.object({
        include: v.optional(v.string()),
        providerAccountId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        requestId: v.optional(v.string()),
      }),
    )
    .output(ProviderAccountDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProviderAccountsProviderAccountId: t.procedure
    .input(
      v.object({
        providerAccountId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProviderAccountsProviderAccountIdPreferences: t.procedure
    .input(
      v.object({
        providerAccountId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        preferences: v.optional(ProviderAccountPreferencesSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
