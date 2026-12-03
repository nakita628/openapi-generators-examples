import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonDurationSchema,
  CommonMappingTypeMappingSchema,
  CommonNameSchema,
  CommonNamesSchema,
  CommonStringOrStringArraySchema,
  CommonVersionNumberSchema,
  IndicesCommonAliasSchema,
  IndicesCommonTemplateMappingSchema,
} from '../components'

const t = initTRPC.create()

export const templateRouter = t.router({
  getTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndicesCommonTemplateMappingSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonNamesSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndicesCommonTemplateMappingSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          create: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesCommonAliasSchema).annotate({
              description: 'Aliases for the index.',
            }),
          ),
          index_patterns: Schema.optionalKey(
            CommonStringOrStringArraySchema.annotate({
              description:
                'Array of wildcard expressions used to match the names\nof indexes during creation.',
            }),
          ),
          mappings: Schema.optionalKey(CommonMappingTypeMappingSchema),
          settings: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Configuration options for the index.' }),
          ),
          version: Schema.optionalKey(CommonVersionNumberSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          create: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aliases: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesCommonAliasSchema).annotate({
              description: 'Aliases for the index.',
            }),
          ),
          index_patterns: Schema.optionalKey(
            CommonStringOrStringArraySchema.annotate({
              description:
                'Array of wildcard expressions used to match the names\nof indexes during creation.',
            }),
          ),
          mappings: Schema.optionalKey(CommonMappingTypeMappingSchema),
          settings: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Configuration options for the index.' }),
          ),
          version: Schema.optionalKey(CommonVersionNumberSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headTemplateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonNamesSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          flat_settings: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
