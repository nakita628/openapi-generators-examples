import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApiKeyDetailsResponseSchema,
  ApiKeyParamSchema,
  ApiKeyResponseSchema,
  ApiKeyUsageResponseSchema,
  ConfigParamSchema,
  ConfigResponseSchema,
  ConfigsResponseSchema,
  EndParamSchema,
  LicenseeParamSchema,
  LicenseeResponseSchema,
  LicenseesResponseSchema,
  LimitParamSchema,
  StartParamSchema,
  TagsParamSchema,
  UserTokenParamSchema,
} from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  getKeysKey: t.procedure
    .input(z.object({ key: ApiKeyParamSchema }))
    .output(ApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyConfigs: t.procedure
    .input(z.object({ key: ApiKeyParamSchema, user_token: UserTokenParamSchema.exactOptional() }))
    .output(ConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeysKeyConfigs: t.procedure
    .input(
      z.object({
        key: ApiKeyParamSchema,
        user_token: UserTokenParamSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description: 'A unique name to identify the configuration payload',
            examples: ['woocommerce'],
          }),
        payload: z
          .string()
          .meta({
            description: 'A serialised payload of up to `4096` characters',
            examples: ['{\n  "removeOrganisation": false\n}\n'],
          }),
      }),
    )
    .output(ConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyConfigsConfig: t.procedure
    .input(z.object({ key: ApiKeyParamSchema, config: ConfigParamSchema }))
    .output(ConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeysKeyConfigsConfig: t.procedure
    .input(
      z.object({
        key: ApiKeyParamSchema,
        config: ConfigParamSchema,
        user_token: UserTokenParamSchema.exactOptional(),
        payload: z
          .string()
          .meta({
            description: 'A serialised payload of up to `4096` characters',
            examples: ['{\n  "removeOrganisation": false\n}\n'],
          })
          .exactOptional(),
      }),
    )
    .output(ConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysKeyConfigsConfig: t.procedure
    .input(
      z.object({
        key: ApiKeyParamSchema,
        config: ConfigParamSchema,
        user_token: UserTokenParamSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z.literal(2000),
        message: z.literal('Success'),
        result: z.object({
          deleted: z
            .number()
            .min(0)
            .meta({ examples: [1] }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyDetails: t.procedure
    .input(z.object({ key: ApiKeyParamSchema, user_token: UserTokenParamSchema.exactOptional() }))
    .output(ApiKeyDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyLicensees: t.procedure
    .input(
      z.object({
        key: ApiKeyParamSchema,
        starting_after: z.int32().exactOptional(),
        user_token: UserTokenParamSchema.exactOptional(),
        limit: LimitParamSchema.exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(LicenseesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeysKeyLicensees: t.procedure
    .input(
      z.object({
        key: ApiKeyParamSchema,
        user_token: UserTokenParamSchema.exactOptional(),
        address: z
          .string()
          .meta({
            description:
              "Licensee's first, second and third line address as well as post town concatenated by commas",
            examples: ['12 High Street, Manchester'],
          })
          .exactOptional(),
        daily: z
          .object({
            limit: z
              .number()
              .min(0)
              .meta({
                description:
                  'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
                examples: [10000],
              })
              .exactOptional(),
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Licensee individual or organisation name',
            examples: ['Qwerty Widgets Limited'],
          })
          .exactOptional(),
        postcode: z
          .string()
          .meta({ description: "Licensee's postcode", examples: ['ID1 1QD'] })
          .exactOptional(),
        whitelist: z
          .array(z.string().meta({ examples: ['https://www.example.com'] }))
          .meta({
            description:
              'A list of allowed URLs. An empty list means that whitelisting is disabled',
          })
          .exactOptional(),
      }),
    )
    .output(LicenseeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyLicenseesLicensee: t.procedure
    .input(
      z.object({
        key: ApiKeyParamSchema,
        licensee: LicenseeParamSchema,
        user_token: UserTokenParamSchema.exactOptional(),
      }),
    )
    .output(LicenseeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKeysKeyLicenseesLicensee: t.procedure
    .input(
      z.object({
        key: ApiKeyParamSchema,
        licensee: LicenseeParamSchema,
        user_token: UserTokenParamSchema.exactOptional(),
        address: z
          .string()
          .meta({
            description:
              "Licensee's first, second and third line address as well as post town concatenated by commas",
            examples: ['12 High Street, Manchester'],
          })
          .exactOptional(),
        daily: z
          .object({
            limit: z
              .number()
              .min(0)
              .meta({
                description:
                  'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
                examples: [10000],
              })
              .exactOptional(),
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Licensee individual or organisation name',
            examples: ['Qwerty Widgets Limited'],
          })
          .exactOptional(),
        postcode: z
          .string()
          .meta({ description: "Licensee's postcode", examples: ['ID1 1QD'] })
          .exactOptional(),
        whitelist: z
          .array(z.string().meta({ examples: ['https://www.example.com'] }))
          .meta({
            description:
              'A list of allowed URLs. An empty list means that whitelisting is disabled',
          })
          .exactOptional(),
      }),
    )
    .output(LicenseeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysKeyLicenseesLicensee: t.procedure
    .input(
      z.object({
        key: ApiKeyParamSchema,
        licensee: LicenseeParamSchema,
        user_token: UserTokenParamSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z.literal(2000),
        message: z.literal('Success'),
        result: z.object({
          deleted: z
            .number()
            .min(0)
            .meta({ examples: [1] }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyLookups: t.procedure
    .input(
      z.object({
        key: ApiKeyParamSchema,
        start: StartParamSchema.exactOptional(),
        end: EndParamSchema.exactOptional(),
        licensee: LicenseeParamSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyUsage: t.procedure
    .input(
      z.object({
        key: ApiKeyParamSchema,
        start: StartParamSchema.exactOptional(),
        end: EndParamSchema.exactOptional(),
        tags: TagsParamSchema.exactOptional(),
        licensee: LicenseeParamSchema.exactOptional(),
      }),
    )
    .output(ApiKeyUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
