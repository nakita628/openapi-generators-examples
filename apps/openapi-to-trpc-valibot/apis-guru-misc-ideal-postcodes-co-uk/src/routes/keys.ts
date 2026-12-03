import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ key: ApiKeyParamSchema }))
    .output(ApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyConfigs: t.procedure
    .input(v.object({ key: ApiKeyParamSchema, user_token: v.optional(UserTokenParamSchema) }))
    .output(ConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeysKeyConfigs: t.procedure
    .input(
      v.object({
        key: ApiKeyParamSchema,
        user_token: v.optional(UserTokenParamSchema),
        name: v.pipe(
          v.string(),
          v.description('A unique name to identify the configuration payload'),
          v.metadata({ examples: ['woocommerce'] }),
        ),
        payload: v.pipe(
          v.string(),
          v.description('A serialised payload of up to `4096` characters'),
          v.metadata({ examples: ['{\n  "removeOrganisation": false\n}\n'] }),
        ),
      }),
    )
    .output(ConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyConfigsConfig: t.procedure
    .input(v.object({ key: ApiKeyParamSchema, config: ConfigParamSchema }))
    .output(ConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeysKeyConfigsConfig: t.procedure
    .input(
      v.object({
        key: ApiKeyParamSchema,
        config: ConfigParamSchema,
        user_token: v.optional(UserTokenParamSchema),
        payload: v.optional(
          v.pipe(
            v.string(),
            v.description('A serialised payload of up to `4096` characters'),
            v.metadata({ examples: ['{\n  "removeOrganisation": false\n}\n'] }),
          ),
        ),
      }),
    )
    .output(ConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysKeyConfigsConfig: t.procedure
    .input(
      v.object({
        key: ApiKeyParamSchema,
        config: ConfigParamSchema,
        user_token: v.optional(UserTokenParamSchema),
      }),
    )
    .output(
      v.object({
        code: v.literal(2000),
        message: v.literal('Success'),
        result: v.object({
          deleted: v.pipe(v.pipe(v.number(), v.minValue(0)), v.metadata({ examples: [1] })),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyDetails: t.procedure
    .input(v.object({ key: ApiKeyParamSchema, user_token: v.optional(UserTokenParamSchema) }))
    .output(ApiKeyDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyLicensees: t.procedure
    .input(
      v.object({
        key: ApiKeyParamSchema,
        starting_after: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        user_token: v.optional(UserTokenParamSchema),
        limit: v.optional(LimitParamSchema),
        query: v.optional(v.string()),
      }),
    )
    .output(LicenseesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeysKeyLicensees: t.procedure
    .input(
      v.object({
        key: ApiKeyParamSchema,
        user_token: v.optional(UserTokenParamSchema),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Licensee's first, second and third line address as well as post town concatenated by commas",
            ),
            v.metadata({ examples: ['12 High Street, Manchester'] }),
          ),
        ),
        daily: v.optional(
          v.partial(
            v.object({
              limit: v.pipe(
                v.pipe(v.number(), v.minValue(0)),
                v.description(
                  'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
                ),
                v.metadata({ examples: [10000] }),
              ),
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Licensee individual or organisation name'),
            v.metadata({ examples: ['Qwerty Widgets Limited'] }),
          ),
        ),
        postcode: v.optional(
          v.pipe(
            v.string(),
            v.description("Licensee's postcode"),
            v.metadata({ examples: ['ID1 1QD'] }),
          ),
        ),
        whitelist: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['https://www.example.com'] }))),
            v.description(
              'A list of allowed URLs. An empty list means that whitelisting is disabled',
            ),
          ),
        ),
      }),
    )
    .output(LicenseeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyLicenseesLicensee: t.procedure
    .input(
      v.object({
        key: ApiKeyParamSchema,
        licensee: LicenseeParamSchema,
        user_token: v.optional(UserTokenParamSchema),
      }),
    )
    .output(LicenseeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKeysKeyLicenseesLicensee: t.procedure
    .input(
      v.object({
        key: ApiKeyParamSchema,
        licensee: LicenseeParamSchema,
        user_token: v.optional(UserTokenParamSchema),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Licensee's first, second and third line address as well as post town concatenated by commas",
            ),
            v.metadata({ examples: ['12 High Street, Manchester'] }),
          ),
        ),
        daily: v.optional(
          v.partial(
            v.object({
              limit: v.pipe(
                v.pipe(v.number(), v.minValue(0)),
                v.description(
                  'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
                ),
                v.metadata({ examples: [10000] }),
              ),
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Licensee individual or organisation name'),
            v.metadata({ examples: ['Qwerty Widgets Limited'] }),
          ),
        ),
        postcode: v.optional(
          v.pipe(
            v.string(),
            v.description("Licensee's postcode"),
            v.metadata({ examples: ['ID1 1QD'] }),
          ),
        ),
        whitelist: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['https://www.example.com'] }))),
            v.description(
              'A list of allowed URLs. An empty list means that whitelisting is disabled',
            ),
          ),
        ),
      }),
    )
    .output(LicenseeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysKeyLicenseesLicensee: t.procedure
    .input(
      v.object({
        key: ApiKeyParamSchema,
        licensee: LicenseeParamSchema,
        user_token: v.optional(UserTokenParamSchema),
      }),
    )
    .output(
      v.object({
        code: v.literal(2000),
        message: v.literal('Success'),
        result: v.object({
          deleted: v.pipe(v.pipe(v.number(), v.minValue(0)), v.metadata({ examples: [1] })),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyLookups: t.procedure
    .input(
      v.object({
        key: ApiKeyParamSchema,
        start: v.optional(StartParamSchema),
        end: v.optional(EndParamSchema),
        licensee: v.optional(LicenseeParamSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyUsage: t.procedure
    .input(
      v.object({
        key: ApiKeyParamSchema,
        start: v.optional(StartParamSchema),
        end: v.optional(EndParamSchema),
        tags: v.optional(TagsParamSchema),
        licensee: v.optional(LicenseeParamSchema),
      }),
    )
    .output(ApiKeyUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
