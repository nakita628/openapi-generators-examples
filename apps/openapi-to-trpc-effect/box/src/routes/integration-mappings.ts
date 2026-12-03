import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
import {
  FolderReferenceSchema,
  IntegrationMappingBoxItemSlackSchema,
  IntegrationMappingSchema,
  IntegrationMappingSlackCreateRequestSchema,
  IntegrationMappingSlackOptionsSchema,
  IntegrationMappingTeamsCreateRequestSchema,
  IntegrationMappingTeamsSchema,
  IntegrationMappingsSchema,
  IntegrationMappingsTeamsSchema,
} from '../components'

const t = initTRPC.create()

export const integrationMappingsRouter = t.router({
  getIntegrationMappingsSlack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
          partner_item_type: Schema.optionalKey(Schema.Literal('channel')),
          partner_item_id: Schema.optionalKey(Schema.String),
          box_item_id: Schema.optionalKey(Schema.String),
          box_item_type: Schema.optionalKey(Schema.Literal('folder')),
          is_manually_created: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationMappingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationMappingsSlack: t.procedure
    .input(Schema.toStandardSchemaV1(IntegrationMappingSlackCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(IntegrationMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationMappingsSlackIntegrationMappingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integration_mapping_id: Schema.String,
          box_item: Schema.optionalKey(IntegrationMappingBoxItemSlackSchema),
          options: Schema.optionalKey(IntegrationMappingSlackOptionsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationMappingsSlackIntegrationMappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ integration_mapping_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationMappingsTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partner_item_type: Schema.optionalKey(Schema.Literals(['channel', 'team'])),
          partner_item_id: Schema.optionalKey(Schema.String),
          box_item_id: Schema.optionalKey(Schema.String),
          box_item_type: Schema.optionalKey(Schema.Literal('folder')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationMappingsTeamsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationMappingsTeams: t.procedure
    .input(Schema.toStandardSchemaV1(IntegrationMappingTeamsCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(IntegrationMappingTeamsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntegrationMappingsTeamsIntegrationMappingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integration_mapping_id: Schema.String,
          box_item: Schema.optionalKey(
            (() => {
              const M0 = FolderReferenceSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'The Box folder, to which the object from the partner app domain is mapped.',
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationMappingTeamsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationMappingsTeamsIntegrationMappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ integration_mapping_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
