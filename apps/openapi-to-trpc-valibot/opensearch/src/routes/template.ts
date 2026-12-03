import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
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
    .output(v.record(v.string(), IndicesCommonTemplateMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateName: t.procedure
    .input(
      v.object({
        name: CommonNamesSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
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
    .output(v.record(v.string(), IndicesCommonTemplateMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplateName: t.procedure
    .input(
      v.object({
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        create: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        order: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesCommonAliasSchema),
            v.description('Aliases for the index.'),
          ),
        ),
        index_patterns: v.optional(
          v.pipe(
            CommonStringOrStringArraySchema,
            v.description(
              'Array of wildcard expressions used to match the names\nof indexes during creation.',
            ),
          ),
        ),
        mappings: v.optional(CommonMappingTypeMappingSchema),
        settings: v.optional(
          v.pipe(v.any(), v.description('Configuration options for the index.')),
        ),
        version: v.optional(CommonVersionNumberSchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateName: t.procedure
    .input(
      v.object({
        name: CommonNameSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        create: v.optional(v.boolean(), false),
        master_timeout: v.optional(CommonDurationSchema),
        order: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aliases: v.optional(
          v.pipe(
            v.record(v.string(), IndicesCommonAliasSchema),
            v.description('Aliases for the index.'),
          ),
        ),
        index_patterns: v.optional(
          v.pipe(
            CommonStringOrStringArraySchema,
            v.description(
              'Array of wildcard expressions used to match the names\nof indexes during creation.',
            ),
          ),
        ),
        mappings: v.optional(CommonMappingTypeMappingSchema),
        settings: v.optional(
          v.pipe(v.any(), v.description('Configuration options for the index.')),
        ),
        version: v.optional(CommonVersionNumberSchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplateName: t.procedure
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
  headTemplateName: t.procedure
    .input(
      v.object({
        name: CommonNamesSchema,
        cluster_manager_timeout: v.optional(CommonDurationSchema),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
