import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  ShuttleSubjectMappingCreateRequestSchema,
  ShuttleSubjectMappingSchema,
  ShuttleSubjectMappingsSchema,
  ShuttleTargetSubjectInputSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleSubjectMappingsRouter = t.router({
  getShuttleSubjectMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String,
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShuttleSubjectMappingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleSubjectMappings: t.procedure
    .input(Schema.toStandardSchemaV1(ShuttleSubjectMappingCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ShuttleSubjectMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleSubjectMappingsShuttleSubjectMappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shuttle_subject_mapping_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ShuttleSubjectMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleSubjectMappingsShuttleSubjectMappingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shuttle_subject_mapping_id: Schema.String,
          is_subject_skipped: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this subject should be skipped during the migration.',
              jsonSchemaExamples: [true],
            }),
          ),
          target: Schema.optionalKey(
            Schema.Union([
              ShuttleTargetSubjectInputSchema,
              Schema.NullOr(
                Schema.StructWithRest(Schema.Struct({}), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
              ).annotate({
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              }),
            ]).annotate({
              description:
                'The Box target to map to. Set to `null` only for a skipped subject.\nSetting it to `null` while the mapping is active fails validation.\nUpdating `is_subject_skipped` alone preserves the existing target.',
              jsonSchemaExamples: [{ type: 'user', id: '12345678' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShuttleSubjectMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleSubjectMappingsShuttleSubjectMappingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shuttle_subject_mapping_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
