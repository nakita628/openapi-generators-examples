import { os } from '@orpc/server'
import * as z from 'zod'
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

export const getComponentTemplate = os
  .route({
    method: 'GET',
    path: '/_component_template',
    description: 'Returns one or more component templates.',
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.default('30s').exactOptional(),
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
  .output(z.object({ component_templates: z.array(ClusterCommonComponentTemplateSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComponentTemplateName = os
  .route({
    method: 'GET',
    path: '/_component_template/{name}',
    description: 'Returns one or more component templates.',
  })
  .input(
    z.object({
      name: CommonNameSchema,
      cluster_manager_timeout: CommonDurationSchema.default('30s').exactOptional(),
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
  .output(z.object({ component_templates: z.array(ClusterCommonComponentTemplateSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComponentTemplateName = os
  .route({
    method: 'POST',
    path: '/_component_template/{name}',
    description: 'Creates or updates a component template.',
  })
  .input(
    z.object({
      name: CommonNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      create: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      allow_auto_create: z
        .boolean()
        .meta({
          description:
            'This setting overrides the `action.auto_create_index` cluster setting.\nWhen set to `true` in a component template, indexes are automatically created using that\ntemplate. When set to `false`, data streams matching the component template must always be explicitly created.',
        })
        .exactOptional(),
      template: IndicesCommonIndexStateSchema,
      version: CommonVersionNumberSchema.exactOptional(),
      _meta: CommonMetadataSchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putComponentTemplateName = os
  .route({
    method: 'PUT',
    path: '/_component_template/{name}',
    description: 'Creates or updates a component template.',
  })
  .input(
    z.object({
      name: CommonNameSchema,
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      create: z.stringbool().default(false).exactOptional(),
      master_timeout: CommonDurationSchema.exactOptional(),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      allow_auto_create: z
        .boolean()
        .meta({
          description:
            'This setting overrides the `action.auto_create_index` cluster setting.\nWhen set to `true` in a component template, indexes are automatically created using that\ntemplate. When set to `false`, data streams matching the component template must always be explicitly created.',
        })
        .exactOptional(),
      template: IndicesCommonIndexStateSchema,
      version: CommonVersionNumberSchema.exactOptional(),
      _meta: CommonMetadataSchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteComponentTemplateName = os
  .route({
    method: 'DELETE',
    path: '/_component_template/{name}',
    description: 'Deletes a component template.',
  })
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
