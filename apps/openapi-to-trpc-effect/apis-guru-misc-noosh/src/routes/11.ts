import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  FileResponseVOSchema,
  FileTagResponseVOSchema,
  SpecHTTPStatusVOSchema,
  SpecTypeFieldsListVOSchema,
  SpecVersionPersistVOSchema,
  V1x1InvitedTeamMemberResultsVOSchema,
  V1x1ProperyPOSchema,
  V1x1SpecExpandVOSchema,
} from '../components'

const t = initTRPC.create()

export const _11Router = t.router({
  get11WorkgroupsWorkgroupIdProjectsProjectIdFileTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileTagResponseVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdProjectsProjectIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileResponseVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post11WorkgroupsWorkgroupIdProjectsProjectIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileResponseVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          file_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileResponseVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          spec_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V1x1SpecExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          spec_id: Schema.String,
          first_level_custom_fields: Schema.optionalKey(V1x1ProperyPOSchema),
          header_custom_fields: Schema.optionalKey(V1x1ProperyPOSchema),
          product_type_id: Schema.optionalKey(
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
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_1: Schema.optionalKey(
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
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_2: Schema.optionalKey(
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
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_3: Schema.optionalKey(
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
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_4: Schema.optionalKey(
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
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_5: Schema.optionalKey(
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
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          second_level_custom_fields: Schema.optionalKey(
            Schema.Array(V1x1ProperyPOSchema).annotate({ description: '' }),
          ),
          sku: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample sku'] }),
          ),
          spec_name: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
          ),
          spec_type_id: Schema.optionalKey(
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
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          versions: Schema.optionalKey(
            Schema.Array(SpecVersionPersistVOSchema).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post11WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          role_id: Schema.optionalKey(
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
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          team_template_id: Schema.optionalKey(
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
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          user_id: Schema.optionalKey(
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
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, spec_type_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpecTypeFieldsListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
