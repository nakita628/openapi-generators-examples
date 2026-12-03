import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema, '30s'),
        flat_settings: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.object({ component_templates: v.array(ClusterCommonComponentTemplateSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComponentTemplateName: t.procedure
    .input(
      v.object({
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema, '30s'),
        flat_settings: v.optional(v.boolean(), false),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.object({ component_templates: v.array(ClusterCommonComponentTemplateSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putComponentTemplateName: t.procedure
    .input(
      v.object({
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        create: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        allow_auto_create: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'This setting overrides the `action.auto_create_index` cluster setting.\nWhen set to `true` in a component template, indexes are automatically created using that\ntemplate. When set to `false`, data streams matching the component template must always be explicitly created.',
            ),
          ),
        ),
        template: IndicesCommonIndexStateSchema,
        version: v.optional(CommonVersionNumberSchema),
        _meta: v.optional(CommonMetadataSchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postComponentTemplateName: t.procedure
    .input(
      v.object({
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        create: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        allow_auto_create: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'This setting overrides the `action.auto_create_index` cluster setting.\nWhen set to `true` in a component template, indexes are automatically created using that\ntemplate. When set to `false`, data streams matching the component template must always be explicitly created.',
            ),
          ),
        ),
        template: IndicesCommonIndexStateSchema,
        version: v.optional(CommonVersionNumberSchema),
        _meta: v.optional(CommonMetadataSchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteComponentTemplateName: t.procedure
    .input(
      v.object({
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        master_timeout: v.optional(CommonDurationSchema),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headComponentTemplateName: t.procedure
    .input(
      v.object({
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        local: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
