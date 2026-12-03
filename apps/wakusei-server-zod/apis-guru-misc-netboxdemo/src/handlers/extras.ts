import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConfigContextSchema,
  ExportTemplateSchema,
  GraphSchema,
  ImageAttachmentSchema,
  ObjectChangeSchema,
  TagSchema,
  WritableConfigContextSchema,
  WritableExportTemplateSchema,
} from '../components'

export const getExtrasCustomFieldChoices = os
  .route({ method: 'GET', path: '/extras/_custom_field_choices/', tags: ['extras'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasCustomFieldChoicesId = os
  .route({ method: 'GET', path: '/extras/_custom_field_choices/{id}/', tags: ['extras'] })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasConfigContexts = os
  .route({
    method: 'GET',
    path: '/extras/config-contexts/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      is_active: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      role_id: z.string().exactOptional(),
      role: z.string().exactOptional(),
      platform_id: z.string().exactOptional(),
      platform: z.string().exactOptional(),
      cluster_group_id: z.string().exactOptional(),
      cluster_group: z.string().exactOptional(),
      cluster_id: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      role_id__n: z.string().exactOptional(),
      role__n: z.string().exactOptional(),
      platform_id__n: z.string().exactOptional(),
      platform__n: z.string().exactOptional(),
      cluster_group_id__n: z.string().exactOptional(),
      cluster_group__n: z.string().exactOptional(),
      cluster_id__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ConfigContextSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasConfigContexts = os
  .route({ method: 'POST', path: '/extras/config-contexts/', tags: ['extras'], successStatus: 201 })
  .input(WritableConfigContextSchema)
  .output(ConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasConfigContextsId = os
  .route({
    method: 'GET',
    path: '/extras/config-contexts/{id}/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasConfigContextsId = os
  .route({ method: 'PUT', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cluster_groups: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      clusters: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      data: z.string(),
      description: z.string().max(200).exactOptional(),
      is_active: z.boolean().exactOptional(),
      name: z.string().min(1).max(100),
      platforms: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      regions: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      roles: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      sites: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tags: z
        .array(z.string().regex(/^[-a-zA-Z0-9_]+$/))
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tenant_groups: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tenants: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      weight: z.int().min(0).max(32767).exactOptional(),
    }),
  )
  .output(ConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasConfigContextsId = os
  .route({
    method: 'DELETE',
    path: '/extras/config-contexts/{id}/',
    tags: ['extras'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasConfigContextsId = os
  .route({ method: 'PATCH', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cluster_groups: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      clusters: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      data: z.string(),
      description: z.string().max(200).exactOptional(),
      is_active: z.boolean().exactOptional(),
      name: z.string().min(1).max(100),
      platforms: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      regions: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      roles: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      sites: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tags: z
        .array(z.string().regex(/^[-a-zA-Z0-9_]+$/))
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tenant_groups: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      tenants: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      weight: z.int().min(0).max(32767).exactOptional(),
    }),
  )
  .output(ConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasExportTemplates = os
  .route({
    method: 'GET',
    path: '/extras/export-templates/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      content_type: z.string().exactOptional(),
      name: z.string().exactOptional(),
      template_language: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      content_type__n: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      template_language__n: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ExportTemplateSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasExportTemplates = os
  .route({
    method: 'POST',
    path: '/extras/export-templates/',
    tags: ['extras'],
    successStatus: 201,
  })
  .input(WritableExportTemplateSchema)
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasExportTemplatesId = os
  .route({
    method: 'GET',
    path: '/extras/export-templates/{id}/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasExportTemplatesId = os
  .route({ method: 'PUT', path: '/extras/export-templates/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      content_type: z.string(),
      description: z.string().max(200).exactOptional(),
      file_extension: z
        .string()
        .max(15)
        .meta({ description: 'Extension to append to the rendered filename' })
        .exactOptional(),
      mime_type: z
        .string()
        .max(50)
        .meta({ description: 'Defaults to <code>text/plain</code>' })
        .exactOptional(),
      name: z.string().min(1).max(100),
      template_code: z
        .string()
        .min(1)
        .meta({
          description:
            'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
        }),
      template_language: z.enum(['django', 'jinja2']).exactOptional(),
    }),
  )
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasExportTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/extras/export-templates/{id}/',
    tags: ['extras'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasExportTemplatesId = os
  .route({ method: 'PATCH', path: '/extras/export-templates/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      content_type: z.string(),
      description: z.string().max(200).exactOptional(),
      file_extension: z
        .string()
        .max(15)
        .meta({ description: 'Extension to append to the rendered filename' })
        .exactOptional(),
      mime_type: z
        .string()
        .max(50)
        .meta({ description: 'Defaults to <code>text/plain</code>' })
        .exactOptional(),
      name: z.string().min(1).max(100),
      template_code: z
        .string()
        .min(1)
        .meta({
          description:
            'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
        }),
      template_language: z.enum(['django', 'jinja2']).exactOptional(),
    }),
  )
  .output(ExportTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasGraphs = os
  .route({
    method: 'GET',
    path: '/extras/graphs/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      type: z.string().exactOptional(),
      name: z.string().exactOptional(),
      template_language: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      template_language__n: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(GraphSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasGraphs = os
  .route({ method: 'POST', path: '/extras/graphs/', tags: ['extras'], successStatus: 201 })
  .input(GraphSchema)
  .output(GraphSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasGraphsId = os
  .route({
    method: 'GET',
    path: '/extras/graphs/{id}/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(GraphSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasGraphsId = os
  .route({ method: 'PUT', path: '/extras/graphs/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      link: z.url().max(200).exactOptional(),
      name: z.string().min(1).max(100),
      source: z.string().min(1).max(500),
      template_language: z.enum(['django', 'jinja2']).exactOptional(),
      type: z.string(),
      weight: z.int().min(0).max(32767).exactOptional(),
    }),
  )
  .output(GraphSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasGraphsId = os
  .route({ method: 'DELETE', path: '/extras/graphs/{id}/', tags: ['extras'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasGraphsId = os
  .route({ method: 'PATCH', path: '/extras/graphs/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      link: z.url().max(200).exactOptional(),
      name: z.string().min(1).max(100),
      source: z.string().min(1).max(500),
      template_language: z.enum(['django', 'jinja2']).exactOptional(),
      type: z.string(),
      weight: z.int().min(0).max(32767).exactOptional(),
    }),
  )
  .output(GraphSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasImageAttachments = os
  .route({
    method: 'GET',
    path: '/extras/image-attachments/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ImageAttachmentSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasImageAttachments = os
  .route({
    method: 'POST',
    path: '/extras/image-attachments/',
    tags: ['extras'],
    successStatus: 201,
  })
  .input(ImageAttachmentSchema)
  .output(ImageAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasImageAttachmentsId = os
  .route({
    method: 'GET',
    path: '/extras/image-attachments/{id}/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ImageAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasImageAttachmentsId = os
  .route({ method: 'PUT', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      content_type: z.string(),
      created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      image: z.url().meta({ readOnly: true }).exactOptional(),
      image_height: z.int().min(0).max(32767),
      image_width: z.int().min(0).max(32767),
      name: z.string().max(50).exactOptional(),
      object_id: z.int().min(0).max(2147483647),
      parent: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ImageAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasImageAttachmentsId = os
  .route({
    method: 'DELETE',
    path: '/extras/image-attachments/{id}/',
    tags: ['extras'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasImageAttachmentsId = os
  .route({ method: 'PATCH', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      content_type: z.string(),
      created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      image: z.url().meta({ readOnly: true }).exactOptional(),
      image_height: z.int().min(0).max(32767),
      image_width: z.int().min(0).max(32767),
      name: z.string().max(50).exactOptional(),
      object_id: z.int().min(0).max(2147483647),
      parent: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ImageAttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasObjectChanges = os
  .route({
    method: 'GET',
    path: '/extras/object-changes/',
    tags: ['extras'],
    description: 'Retrieve a list of recent changes.',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      user: z.string().exactOptional(),
      user_name: z.string().exactOptional(),
      request_id: z.string().exactOptional(),
      action: z.string().exactOptional(),
      changed_object_type: z.string().exactOptional(),
      changed_object_id: z.string().exactOptional(),
      object_repr: z.string().exactOptional(),
      q: z.string().exactOptional(),
      time: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      user__n: z.string().exactOptional(),
      user_name__n: z.string().exactOptional(),
      user_name__ic: z.string().exactOptional(),
      user_name__nic: z.string().exactOptional(),
      user_name__iew: z.string().exactOptional(),
      user_name__niew: z.string().exactOptional(),
      user_name__isw: z.string().exactOptional(),
      user_name__nisw: z.string().exactOptional(),
      user_name__ie: z.string().exactOptional(),
      user_name__nie: z.string().exactOptional(),
      action__n: z.string().exactOptional(),
      changed_object_type__n: z.string().exactOptional(),
      changed_object_id__n: z.string().exactOptional(),
      changed_object_id__lte: z.string().exactOptional(),
      changed_object_id__lt: z.string().exactOptional(),
      changed_object_id__gte: z.string().exactOptional(),
      changed_object_id__gt: z.string().exactOptional(),
      object_repr__n: z.string().exactOptional(),
      object_repr__ic: z.string().exactOptional(),
      object_repr__nic: z.string().exactOptional(),
      object_repr__iew: z.string().exactOptional(),
      object_repr__niew: z.string().exactOptional(),
      object_repr__isw: z.string().exactOptional(),
      object_repr__nisw: z.string().exactOptional(),
      object_repr__ie: z.string().exactOptional(),
      object_repr__nie: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ObjectChangeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasObjectChangesId = os
  .route({
    method: 'GET',
    path: '/extras/object-changes/{id}/',
    tags: ['extras'],
    description: 'Retrieve a list of recent changes.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ObjectChangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasReports = os
  .route({
    method: 'GET',
    path: '/extras/reports/',
    tags: ['extras'],
    description:
      'Compile all reports and their related results (if any). Result data is deferred in the list view.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasReportsId = os
  .route({
    method: 'GET',
    path: '/extras/reports/{id}/',
    tags: ['extras'],
    description: 'Retrieve a single Report identified as "<module>.<report>".',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasReportsIdRun = os
  .route({
    method: 'POST',
    path: '/extras/reports/{id}/run/',
    tags: ['extras'],
    description:
      'Run a Report and create a new ReportResult, overwriting any previous result for the Report.',
    successStatus: 201,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasScripts = os
  .route({ method: 'GET', path: '/extras/scripts/', tags: ['extras'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasScriptsId = os
  .route({ method: 'GET', path: '/extras/scripts/{id}/', tags: ['extras'] })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasTags = os
  .route({
    method: 'GET',
    path: '/extras/tags/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      color: z.string().exactOptional(),
      q: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      color__n: z.string().exactOptional(),
      color__ic: z.string().exactOptional(),
      color__nic: z.string().exactOptional(),
      color__iew: z.string().exactOptional(),
      color__niew: z.string().exactOptional(),
      color__isw: z.string().exactOptional(),
      color__nisw: z.string().exactOptional(),
      color__ie: z.string().exactOptional(),
      color__nie: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(TagSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExtrasTags = os
  .route({ method: 'POST', path: '/extras/tags/', tags: ['extras'], successStatus: 201 })
  .input(TagSchema)
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtrasTagsId = os
  .route({
    method: 'GET',
    path: '/extras/tags/{id}/',
    tags: ['extras'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExtrasTagsId = os
  .route({ method: 'PUT', path: '/extras/tags/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .min(1)
        .max(6)
        .exactOptional(),
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(100),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tagged_items: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExtrasTagsId = os
  .route({ method: 'DELETE', path: '/extras/tags/{id}/', tags: ['extras'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExtrasTagsId = os
  .route({ method: 'PATCH', path: '/extras/tags/{id}/', tags: ['extras'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      color: z
        .string()
        .regex(/^[0-9a-f]{6}$/)
        .min(1)
        .max(6)
        .exactOptional(),
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(100),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tagged_items: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
