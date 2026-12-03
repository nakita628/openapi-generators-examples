import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(
      z.object({ include: z.string().exactOptional(), providerIds: z.string().exactOptional() }),
    )
    .output(ProviderAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProviderAccounts: t.procedure
    .input(
      z.object({
        providerAccountIds: z.string(),
        aggregationSource: z.enum(['SYSTEM', 'USER']).exactOptional(),
        consentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Consent Id generated for the request through POST Consent.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li></ul>',
          })
          .exactOptional(),
        dataset: z.array(ProvidersDatasetSchema).exactOptional(),
        datasetName: z
          .array(z.enum(['BASIC_AGG_DATA', 'ADVANCE_AGG_DATA', 'ACCT_PROFILE', 'DOCUMENT']))
          .exactOptional(),
        field: z.array(FieldSchema),
        preferences: ProviderAccountPreferencesSchema.exactOptional(),
      }),
    )
    .output(UpdatedProviderAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProviderAccountsProfile: t.procedure
    .input(z.object({ providerAccountId: z.string().exactOptional() }))
    .output(ProviderAccountUserProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProviderAccountsProviderAccountId: t.procedure
    .input(
      z.object({
        include: z.string().exactOptional(),
        providerAccountId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        requestId: z.string().exactOptional(),
      }),
    )
    .output(ProviderAccountDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProviderAccountsProviderAccountId: t.procedure
    .input(
      z.object({
        providerAccountId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProviderAccountsProviderAccountIdPreferences: t.procedure
    .input(
      z.object({
        providerAccountId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        preferences: ProviderAccountPreferencesSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
