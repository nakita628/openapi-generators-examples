import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema })))
    .output(Schema.toStandardSchemaV1(ApiKeyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: ApiKeyParamSchema,
          user_token: Schema.optionalKey(UserTokenParamSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeysKeyConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: ApiKeyParamSchema,
          user_token: Schema.optionalKey(UserTokenParamSchema),
          name: Schema.String.annotate({
            description: 'A unique name to identify the configuration payload',
            jsonSchemaExamples: ['woocommerce'],
          }),
          payload: Schema.String.annotate({
            description: 'A serialised payload of up to `4096` characters',
            jsonSchemaExamples: ['{\n  "removeOrganisation": false\n}\n'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyConfigsConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: ApiKeyParamSchema, config: ConfigParamSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeysKeyConfigsConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: ApiKeyParamSchema,
          config: ConfigParamSchema,
          user_token: Schema.optionalKey(UserTokenParamSchema),
          payload: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A serialised payload of up to `4096` characters',
              jsonSchemaExamples: ['{\n  "removeOrganisation": false\n}\n'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysKeyConfigsConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: ApiKeyParamSchema,
          config: ConfigParamSchema,
          user_token: Schema.optionalKey(UserTokenParamSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.Literal(2000),
          message: Schema.Literal('Success'),
          result: Schema.Struct({
            deleted: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [1],
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: ApiKeyParamSchema,
          user_token: Schema.optionalKey(UserTokenParamSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeyDetailsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyLicensees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: ApiKeyParamSchema,
          starting_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          user_token: Schema.optionalKey(UserTokenParamSchema),
          limit: Schema.optionalKey(LimitParamSchema),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LicenseesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeysKeyLicensees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: ApiKeyParamSchema,
          user_token: Schema.optionalKey(UserTokenParamSchema),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Licensee's first, second and third line address as well as post town concatenated by commas",
              jsonSchemaExamples: ['12 High Street, Manchester'],
            }),
          ),
          daily: Schema.optionalKey(
            Schema.Struct({
              limit: Schema.optionalKey(
                Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
                  jsonSchemaExamples: [10000],
                }),
              ),
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Licensee individual or organisation name',
              jsonSchemaExamples: ['Qwerty Widgets Limited'],
            }),
          ),
          postcode: Schema.optionalKey(
            Schema.String.annotate({
              description: "Licensee's postcode",
              jsonSchemaExamples: ['ID1 1QD'],
            }),
          ),
          whitelist: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['https://www.example.com'] }),
            ).annotate({
              description:
                'A list of allowed URLs. An empty list means that whitelisting is disabled',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LicenseeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyLicenseesLicensee: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: ApiKeyParamSchema,
          licensee: LicenseeParamSchema,
          user_token: Schema.optionalKey(UserTokenParamSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LicenseeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKeysKeyLicenseesLicensee: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: ApiKeyParamSchema,
          licensee: LicenseeParamSchema,
          user_token: Schema.optionalKey(UserTokenParamSchema),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Licensee's first, second and third line address as well as post town concatenated by commas",
              jsonSchemaExamples: ['12 High Street, Manchester'],
            }),
          ),
          daily: Schema.optionalKey(
            Schema.Struct({
              limit: Schema.optionalKey(
                Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'The maximum number of lookups this licensee can perform in a day. `null` indicates the limit is not active',
                  jsonSchemaExamples: [10000],
                }),
              ),
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Licensee individual or organisation name',
              jsonSchemaExamples: ['Qwerty Widgets Limited'],
            }),
          ),
          postcode: Schema.optionalKey(
            Schema.String.annotate({
              description: "Licensee's postcode",
              jsonSchemaExamples: ['ID1 1QD'],
            }),
          ),
          whitelist: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['https://www.example.com'] }),
            ).annotate({
              description:
                'A list of allowed URLs. An empty list means that whitelisting is disabled',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LicenseeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysKeyLicenseesLicensee: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: ApiKeyParamSchema,
          licensee: LicenseeParamSchema,
          user_token: Schema.optionalKey(UserTokenParamSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.Literal(2000),
          message: Schema.Literal('Success'),
          result: Schema.Struct({
            deleted: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
              jsonSchemaExamples: [1],
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyLookups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: ApiKeyParamSchema,
          start: Schema.optionalKey(StartParamSchema),
          end: Schema.optionalKey(EndParamSchema),
          licensee: Schema.optionalKey(LicenseeParamSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysKeyUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: ApiKeyParamSchema,
          start: Schema.optionalKey(StartParamSchema),
          end: Schema.optionalKey(EndParamSchema),
          tags: Schema.optionalKey(TagsParamSchema),
          licensee: Schema.optionalKey(LicenseeParamSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeyUsageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
