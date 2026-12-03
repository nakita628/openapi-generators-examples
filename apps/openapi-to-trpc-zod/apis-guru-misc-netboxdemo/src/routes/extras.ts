import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const extrasRouter = t.router({
  getExtrasCustomFieldChoices: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasCustomFieldChoicesId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasConfigContexts: t.procedure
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
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasConfigContexts: t.procedure
    .input(WritableConfigContextSchema)
    .output(ConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasConfigContextsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ConfigContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasConfigContextsId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasConfigContextsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasConfigContextsId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasExportTemplates: t.procedure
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
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasExportTemplates: t.procedure
    .input(WritableExportTemplateSchema)
    .output(ExportTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasExportTemplatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ExportTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasExportTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasExportTemplatesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasExportTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasGraphs: t.procedure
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
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasGraphs: t.procedure
    .input(GraphSchema)
    .output(GraphSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasGraphsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(GraphSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasGraphsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        link: z.url().max(200).exactOptional(),
        name: z.string().min(1).max(100),
        source: z.string().min(1).max(500),
        template_language: z.enum(['django', 'jinja2']).exactOptional(),
        type: z.string(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(GraphSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasGraphsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasGraphsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        link: z.url().max(200).exactOptional(),
        name: z.string().min(1).max(100),
        source: z.string().min(1).max(500),
        template_language: z.enum(['django', 'jinja2']).exactOptional(),
        type: z.string(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(GraphSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasImageAttachments: t.procedure
    .input(z.object({ limit: z.int().exactOptional(), offset: z.int().exactOptional() }))
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(ImageAttachmentSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasImageAttachments: t.procedure
    .input(ImageAttachmentSchema)
    .output(ImageAttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasImageAttachmentsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ImageAttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasImageAttachmentsId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasImageAttachmentsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasImageAttachmentsId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasObjectChanges: t.procedure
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
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasObjectChangesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ObjectChangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasReports: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasReportsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postExtrasReportsIdRun: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasScripts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasScriptsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasTags: t.procedure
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
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasTags: t.procedure
    .input(TagSchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasTagsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasTagsId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasTagsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasTagsId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
