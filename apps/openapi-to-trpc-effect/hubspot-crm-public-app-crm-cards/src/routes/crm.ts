import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  CardActionsSchema,
  CardDisplayBodySchema,
  CardFetchBodyPatchSchema,
  CardFetchBodySchema,
  CardMigrateViewsResponseSchema,
  IntegratorCardPayloadResponseSchema,
  PublicCardListResponseSchema,
  PublicCardResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmExtensionsCardsDev202609SampleResponse: t.procedure
    .output(Schema.toStandardSchemaV1(IntegratorCardPayloadResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCardsDev202609AppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicCardListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCardsDev202609AppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          actions: CardActionsSchema,
          display: CardDisplayBodySchema,
          fetch: CardFetchBodySchema,
          title: Schema.String.annotate({
            description: 'The top-level title for this card. Displayed to users in the CRM UI.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmExtensionsCardsDev202609AppIdViewsMigrate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          allowDuplicateAppCardIds: Schema.Boolean.annotate({
            description:
              'A boolean flag indicating whether duplicate app card IDs are allowed during the migration process.',
            jsonSchemaExamples: [null],
          }),
          appCardId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'The unique identifier for the new app card to which views will be migrated. This is an integer in int64 format.',
              jsonSchemaExamples: [null],
            }),
          helpdeskAppCardId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The unique identifier for the helpdesk app card, if applicable. This is an integer in int64 format.',
                jsonSchemaExamples: [null],
              }),
          ),
          legacyCrmCardId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'The unique identifier for the legacy CRM card. This is an integer in int64 format.',
              jsonSchemaExamples: [null],
            }),
          tabAppCardId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardMigrateViewsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExtensionsCardsDev202609AppIdCardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          cardId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicCardResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsCardsDev202609AppIdCardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          cardId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmExtensionsCardsDev202609AppIdCardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          cardId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          actions: Schema.optionalKey(CardActionsSchema),
          display: Schema.optionalKey(CardDisplayBodySchema),
          fetch: Schema.optionalKey(CardFetchBodyPatchSchema),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The top-level title for this card. Displayed to users in the CRM UI.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
