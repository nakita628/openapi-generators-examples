import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BatchCheckPermissionResultSchema,
  CheckPermissionResultSchema,
  ExpandedPermissionTreeSchema,
  RelationshipSchema,
  RelationshipsSchema,
  SubjectSetSchema,
} from '../components'

const t = initTRPC.create()

export const relationTuplesRouter = t.router({
  getRelationTuples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(1000n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(250n))),
          page_token: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          object: Schema.optionalKey(Schema.String),
          relation: Schema.optionalKey(Schema.String),
          subject_id: Schema.optionalKey(Schema.String),
          'subject_set.namespace': Schema.optionalKey(Schema.String),
          'subject_set.object': Schema.optionalKey(Schema.String),
          'subject_set.relation': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RelationshipsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRelationTuplesBatchCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'max-depth': Schema.optionalKey(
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
              ),
          ),
          tuples: Schema.optionalKey(Schema.Array(RelationshipSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchCheckPermissionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationTuplesCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.optionalKey(Schema.String),
          object: Schema.optionalKey(Schema.String),
          relation: Schema.optionalKey(Schema.String),
          subject_id: Schema.optionalKey(Schema.String),
          'subject_set.namespace': Schema.optionalKey(Schema.String),
          'subject_set.object': Schema.optionalKey(Schema.String),
          'subject_set.relation': Schema.optionalKey(Schema.String),
          'max-depth': Schema.optionalKey(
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
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckPermissionResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRelationTuplesCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'max-depth': Schema.optionalKey(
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
              ),
          ),
          namespace: Schema.optionalKey(
            Schema.String.annotate({ description: 'Namespace to query' }),
          ),
          object: Schema.optionalKey(Schema.String.annotate({ description: 'Object to query' })),
          relation: Schema.optionalKey(
            Schema.String.annotate({ description: 'Relation to query' }),
          ),
          subject_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
            }),
          ),
          subject_set: Schema.optionalKey(SubjectSetSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckPermissionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationTuplesCheckOpenapi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.optionalKey(Schema.String),
          object: Schema.optionalKey(Schema.String),
          relation: Schema.optionalKey(Schema.String),
          subject_id: Schema.optionalKey(Schema.String),
          'subject_set.namespace': Schema.optionalKey(Schema.String),
          'subject_set.object': Schema.optionalKey(Schema.String),
          'subject_set.relation': Schema.optionalKey(Schema.String),
          'max-depth': Schema.optionalKey(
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
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckPermissionResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRelationTuplesCheckOpenapi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'max-depth': Schema.optionalKey(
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
              ),
          ),
          namespace: Schema.optionalKey(
            Schema.String.annotate({ description: 'Namespace to query' }),
          ),
          object: Schema.optionalKey(Schema.String.annotate({ description: 'Object to query' })),
          relation: Schema.optionalKey(
            Schema.String.annotate({ description: 'Relation to query' }),
          ),
          subject_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
            }),
          ),
          subject_set: Schema.optionalKey(SubjectSetSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckPermissionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationTuplesExpand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          object: Schema.String,
          relation: Schema.String,
          'max-depth': Schema.optionalKey(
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
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpandedPermissionTreeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
