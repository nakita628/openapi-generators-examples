import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateModelVersionSchema,
  CreateRegisteredModelSchema,
  ListModelVersionsResponseSchema,
  ListRegisteredModelsResponseSchema,
  ModelVersionInfoSchema,
  RegisteredModelInfoSchema,
} from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_name: Schema.optionalKey(Schema.String),
          schema_name: Schema.optionalKey(Schema.String),
          max_results: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(50)),
          ),
          page_token: Schema.optionalKey(Schema.String),
          include_browse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRegisteredModelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModels: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRegisteredModelSchema))
    .output(Schema.toStandardSchemaV1(RegisteredModelInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsFullName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          include_browse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisteredModelInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsFullName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ full_name: Schema.String, force: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsFullName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          owner: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Username of the new owner. Only a metastore admin can transfer a model to another user.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'User-provided free-form text description.' }),
          ),
          new_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'New name for the model.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisteredModelInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModelsVersions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelVersionSchema))
    .output(Schema.toStandardSchemaV1(ModelVersionInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsFullNameVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          max_results: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(50)),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListModelVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsFullNameVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          version: Schema.Union([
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelVersionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsFullNameVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          version: Schema.Union([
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsFullNameVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          version: Schema.Union([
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
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'User-provided free-form text description.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelVersionInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsFullNameVersionsVersionFinalize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          full_name: Schema.String,
          version: Schema.Union([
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelVersionInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
