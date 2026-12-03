import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IntunePostureProviderListResponseSchema,
  IntunePostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const intunePostureProvidersRouter = t.router({
  getIntunePostureProvidersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(IntunePostureProviderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntunePostureProvidersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          intune_posture_provider: Schema.StructWithRest(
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
                  jsonSchemaExamples: ['Microsoft Intune'],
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
    .output(Schema.toStandardSchemaV1(IntunePostureProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntunePostureProvidersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(IntunePostureProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntunePostureProvidersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          intune_posture_provider: Schema.StructWithRest(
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
                  jsonSchemaExamples: ['Microsoft Intune'],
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
    .output(Schema.toStandardSchemaV1(IntunePostureProviderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntunePostureProviders: t.procedure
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
    .output(Schema.toStandardSchemaV1(IntunePostureProviderListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
