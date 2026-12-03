import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesCommonTemplateMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateName: t.procedure
    .input(
      z.object({
        name: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesCommonTemplateMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplateName: t.procedure
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        order: z.int32().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the index.' })
          .exactOptional(),
        index_patterns: CommonStringOrStringArraySchema.meta({
          description:
            'Array of wildcard expressions used to match the names\nof indexes during creation.',
        }).exactOptional(),
        mappings: CommonMappingTypeMappingSchema.exactOptional(),
        settings: z
          .any()
          .meta({ description: 'Configuration options for the index.' })
          .exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateName: t.procedure
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        order: z.int32().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the index.' })
          .exactOptional(),
        index_patterns: CommonStringOrStringArraySchema.meta({
          description:
            'Array of wildcard expressions used to match the names\nof indexes during creation.',
        }).exactOptional(),
        mappings: CommonMappingTypeMappingSchema.exactOptional(),
        settings: z
          .any()
          .meta({ description: 'Configuration options for the index.' })
          .exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplateName: t.procedure
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headTemplateName: t.procedure
    .input(
      z.object({
        name: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.boolean().default(false).exactOptional(),
        local: z.boolean().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
