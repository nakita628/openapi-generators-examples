import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ClusterCommonComponentTemplateSchema,
  CommonAcknowledgedResponseBaseSchema,
  CommonDurationSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonStringOrStringArraySchema,
  CommonVersionNumberSchema,
  IndicesCommonIndexStateSchema,
} from '../components'

const t = initTRPC.create()

export const componentTemplateRouter = t.router({
  getComponentTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_manager_timeout: CommonDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ component_templates: Schema.Array(ClusterCommonComponentTemplateSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComponentTemplateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonNameSchema,
          cluster_manager_timeout: CommonDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ component_templates: Schema.Array(ClusterCommonComponentTemplateSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putComponentTemplateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          create: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          allow_auto_create: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This setting overrides the `action.auto_create_index` cluster setting.\nWhen set to `true` in a component template, indexes are automatically created using that\ntemplate. When set to `false`, data streams matching the component template must always be explicitly created.',
            }),
          ),
          template: IndicesCommonIndexStateSchema,
          version: Schema.optionalKey(CommonVersionNumberSchema),
          _meta: Schema.optionalKey(CommonMetadataSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postComponentTemplateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          create: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: Schema.optionalKey(CommonDurationSchema),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          allow_auto_create: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This setting overrides the `action.auto_create_index` cluster setting.\nWhen set to `true` in a component template, indexes are automatically created using that\ntemplate. When set to `false`, data streams matching the component template must always be explicitly created.',
            }),
          ),
          template: IndicesCommonIndexStateSchema,
          version: Schema.optionalKey(CommonVersionNumberSchema),
          _meta: Schema.optionalKey(CommonMetadataSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteComponentTemplateName: t.procedure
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
  headComponentTemplateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: CommonNameSchema,
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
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
