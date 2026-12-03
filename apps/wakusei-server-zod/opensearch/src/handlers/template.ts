import { os } from '@orpc/server'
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

export const getTemplate = os
  .route({ method: 'GET', path: '/_template', description: 'Returns an index template.' })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesCommonTemplateMappingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplateName = os
  .route({ method: 'GET', path: '/_template/{name}', description: 'Returns an index template.' })
  .input(
    z.object({
      name: CommonNamesSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesCommonTemplateMappingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplateName = os
  .route({
    method: 'POST',
    path: '/_template/{name}',
    description: 'Creates or updates an index template.',
  })
  .input(
    z.object({
      name: CommonNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      create: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      aliases: z
        .record(z.string(), IndicesCommonAliasSchema)
        .meta({ description: 'Aliases for the index.' })
        .exactOptional(),
      index_patterns: CommonStringOrStringArraySchema.exactOptional(),
      mappings: CommonMappingTypeMappingSchema.exactOptional(),
      settings: z
        .any()
        .meta({ description: 'Configuration options for the index.' })
        .exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTemplateName = os
  .route({
    method: 'PUT',
    path: '/_template/{name}',
    description: 'Creates or updates an index template.',
  })
  .input(
    z.object({
      name: CommonNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      create: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      aliases: z
        .record(z.string(), IndicesCommonAliasSchema)
        .meta({ description: 'Aliases for the index.' })
        .exactOptional(),
      index_patterns: CommonStringOrStringArraySchema.exactOptional(),
      mappings: CommonMappingTypeMappingSchema.exactOptional(),
      settings: z
        .any()
        .meta({ description: 'Configuration options for the index.' })
        .exactOptional(),
      version: CommonVersionNumberSchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplateName = os
  .route({ method: 'DELETE', path: '/_template/{name}', description: 'Deletes an index template.' })
  .input(
    z.object({
      name: CommonNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
