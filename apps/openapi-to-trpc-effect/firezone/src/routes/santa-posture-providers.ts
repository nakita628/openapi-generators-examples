import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SantaPostureProviderListResponseSchema,
  SantaPostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const santaPostureProvidersRouter = t.router({
  getSantaPostureProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SantaPostureProviderListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSantaPostureProvidersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SantaPostureProviderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSantaPostureProvidersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          santa_posture_provider: Schema.StructWithRest(
            Schema.Struct({
              is_disabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the provider is disabled. A provider can be enabled only while it is verified.',
                  jsonSchemaExamples: [false],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({
                  description:
                    "Name shown to admins, unique across the account's posture providers",
                  jsonSchemaExamples: ['Santa'],
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['is_disabled', 'name'].includes(key)),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SantaPostureProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSantaPostureProvidersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SantaPostureProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSantaPostureProvidersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          santa_posture_provider: Schema.StructWithRest(
            Schema.Struct({
              is_disabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the provider is disabled. A provider can be enabled only while it is verified.',
                  jsonSchemaExamples: [false],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({
                  description:
                    "Name shown to admins, unique across the account's posture providers",
                  jsonSchemaExamples: ['Santa'],
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['is_disabled', 'name'].includes(key)),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SantaPostureProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
