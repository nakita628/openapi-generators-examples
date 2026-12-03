import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConfigContextSchema,
  ContentTypeSchema,
  CustomFieldSchema,
  CustomLinkSchema,
  ExportTemplateSchema,
  ImageAttachmentSchema,
  JobResultSchema,
  JournalEntrySchema,
  NestedTagSchema,
  ObjectChangeSchema,
  SavedFilterSchema,
  TagSchema,
  WebhookSchema,
  WritableConfigContextSchema,
  WritableCustomFieldSchema,
  WritableJournalEntrySchema,
} from '../components'

const t = initTRPC.create()

export const extrasRouter = t.router({
  getExtrasConfigContexts: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        is_active: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        device_type_id: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        platform_id: z.string().exactOptional(),
        platform: z.string().exactOptional(),
        cluster_type_id: z.string().exactOptional(),
        cluster_type: z.string().exactOptional(),
        cluster_group_id: z.string().exactOptional(),
        cluster_group: z.string().exactOptional(),
        cluster_id: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        tag_id: z.string().exactOptional(),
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
        name__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        device_type_id__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        platform_id__n: z.string().exactOptional(),
        platform__n: z.string().exactOptional(),
        cluster_type_id__n: z.string().exactOptional(),
        cluster_type__n: z.string().exactOptional(),
        cluster_group_id__n: z.string().exactOptional(),
        cluster_group__n: z.string().exactOptional(),
        cluster_id__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        tag_id__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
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
  putExtrasConfigContexts: t.procedure
    .input(WritableConfigContextSchema)
    .output(ConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasConfigContexts: t.procedure
    .input(WritableConfigContextSchema)
    .output(ConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasConfigContexts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasConfigContexts: t.procedure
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
        cluster_types: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        clusters: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        data: z.object({}),
        description: z.string().max(200).exactOptional(),
        device_types: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        is_active: z.boolean().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        locations: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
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
        site_groups: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        sites: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z
          .array(z.string().regex(/^[-\w]+$/))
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
        url: z.url().meta({ readOnly: true }).exactOptional(),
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
        cluster_types: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        clusters: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        data: z.object({}),
        description: z.string().max(200).exactOptional(),
        device_types: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        is_active: z.boolean().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        locations: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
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
        site_groups: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        sites: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z
          .array(z.string().regex(/^[-\w]+$/))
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
        url: z.url().meta({ readOnly: true }).exactOptional(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(ConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasContentTypes: t.procedure
    .input(
      z.object({
        id: z.number().exactOptional(),
        app_label: z.string().exactOptional(),
        model: z.string().exactOptional(),
        q: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(ContentTypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasContentTypesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ContentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasCustomFields: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        content_types: z.string().exactOptional(),
        name: z.string().exactOptional(),
        group_name: z.string().exactOptional(),
        required: z.string().exactOptional(),
        search_weight: z.string().exactOptional(),
        filter_logic: z.string().exactOptional(),
        ui_visibility: z.string().exactOptional(),
        weight: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        type: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        content_types__n: z.string().exactOptional(),
        content_types__ic: z.string().exactOptional(),
        content_types__nic: z.string().exactOptional(),
        content_types__iew: z.string().exactOptional(),
        content_types__niew: z.string().exactOptional(),
        content_types__isw: z.string().exactOptional(),
        content_types__nisw: z.string().exactOptional(),
        content_types__ie: z.string().exactOptional(),
        content_types__nie: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        group_name__n: z.string().exactOptional(),
        group_name__ic: z.string().exactOptional(),
        group_name__nic: z.string().exactOptional(),
        group_name__iew: z.string().exactOptional(),
        group_name__niew: z.string().exactOptional(),
        group_name__isw: z.string().exactOptional(),
        group_name__nisw: z.string().exactOptional(),
        group_name__ie: z.string().exactOptional(),
        group_name__nie: z.string().exactOptional(),
        group_name__empty: z.string().exactOptional(),
        search_weight__n: z.string().exactOptional(),
        search_weight__lte: z.string().exactOptional(),
        search_weight__lt: z.string().exactOptional(),
        search_weight__gte: z.string().exactOptional(),
        search_weight__gt: z.string().exactOptional(),
        filter_logic__n: z.string().exactOptional(),
        ui_visibility__n: z.string().exactOptional(),
        weight__n: z.string().exactOptional(),
        weight__lte: z.string().exactOptional(),
        weight__lt: z.string().exactOptional(),
        weight__gte: z.string().exactOptional(),
        weight__gt: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        content_type_id__n: z.string().exactOptional(),
        content_type_id__lte: z.string().exactOptional(),
        content_type_id__lt: z.string().exactOptional(),
        content_type_id__gte: z.string().exactOptional(),
        content_type_id__gt: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(CustomFieldSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasCustomFields: t.procedure
    .input(WritableCustomFieldSchema)
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasCustomFields: t.procedure
    .input(WritableCustomFieldSchema)
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasCustomFields: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasCustomFields: t.procedure
    .input(WritableCustomFieldSchema)
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasCustomFieldsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CustomFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasCustomFieldsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        choices: z
          .array(z.string().min(1).max(100))
          .nullable()
          .meta({ description: 'Comma-separated list of available choices (for selection fields)' })
          .exactOptional(),
        content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        data_type: z.string().meta({ readOnly: true }).exactOptional(),
        default: z
          .object({})
          .nullable()
          .meta({
            description:
              'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
          })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        filter_logic: z
          .enum(['disabled', 'loose', 'exact'])
          .meta({
            description:
              'Loose matches any instance of a given string; exact matches the entire field.',
          })
          .exactOptional(),
        group_name: z
          .string()
          .max(50)
          .meta({ description: 'Custom fields within the same group will be displayed together' })
          .exactOptional(),
        label: z
          .string()
          .max(50)
          .meta({
            description:
              "Name of the field as displayed to users (if not provided, the field's name will be used)",
          })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[a-z0-9_]+$/)
          .min(1)
          .max(50)
          .meta({ description: 'Internal field name' }),
        object_type: z.string().exactOptional(),
        required: z
          .boolean()
          .meta({
            description:
              'If true, this field is required when creating new objects or editing an existing object.',
          })
          .exactOptional(),
        search_weight: z
          .int()
          .min(0)
          .max(32767)
          .meta({
            description:
              'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
          })
          .exactOptional(),
        type: z
          .enum([
            'text',
            'longtext',
            'integer',
            'decimal',
            'boolean',
            'date',
            'url',
            'json',
            'select',
            'multiselect',
            'object',
            'multiobject',
          ])
          .meta({ description: 'The type of data this custom field holds' })
          .exactOptional(),
        ui_visibility: z
          .enum(['read-write', 'read-only', 'hidden'])
          .meta({ description: 'Specifies the visibility of custom field in the UI' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        validation_maximum: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .nullable()
          .meta({ description: 'Maximum allowed value (for numeric fields)' })
          .exactOptional(),
        validation_minimum: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .nullable()
          .meta({ description: 'Minimum allowed value (for numeric fields)' })
          .exactOptional(),
        validation_regex: z
          .string()
          .max(500)
          .meta({
            description:
              'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
          })
          .exactOptional(),
        weight: z
          .int()
          .min(0)
          .max(32767)
          .meta({ description: 'Fields with higher weights appear lower in a form.' })
          .exactOptional(),
      }),
    )
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasCustomFieldsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasCustomFieldsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        choices: z
          .array(z.string().min(1).max(100))
          .nullable()
          .meta({ description: 'Comma-separated list of available choices (for selection fields)' })
          .exactOptional(),
        content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        data_type: z.string().meta({ readOnly: true }).exactOptional(),
        default: z
          .object({})
          .nullable()
          .meta({
            description:
              'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
          })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        filter_logic: z
          .enum(['disabled', 'loose', 'exact'])
          .meta({
            description:
              'Loose matches any instance of a given string; exact matches the entire field.',
          })
          .exactOptional(),
        group_name: z
          .string()
          .max(50)
          .meta({ description: 'Custom fields within the same group will be displayed together' })
          .exactOptional(),
        label: z
          .string()
          .max(50)
          .meta({
            description:
              "Name of the field as displayed to users (if not provided, the field's name will be used)",
          })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[a-z0-9_]+$/)
          .min(1)
          .max(50)
          .meta({ description: 'Internal field name' }),
        object_type: z.string().exactOptional(),
        required: z
          .boolean()
          .meta({
            description:
              'If true, this field is required when creating new objects or editing an existing object.',
          })
          .exactOptional(),
        search_weight: z
          .int()
          .min(0)
          .max(32767)
          .meta({
            description:
              'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
          })
          .exactOptional(),
        type: z
          .enum([
            'text',
            'longtext',
            'integer',
            'decimal',
            'boolean',
            'date',
            'url',
            'json',
            'select',
            'multiselect',
            'object',
            'multiobject',
          ])
          .meta({ description: 'The type of data this custom field holds' })
          .exactOptional(),
        ui_visibility: z
          .enum(['read-write', 'read-only', 'hidden'])
          .meta({ description: 'Specifies the visibility of custom field in the UI' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        validation_maximum: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .nullable()
          .meta({ description: 'Maximum allowed value (for numeric fields)' })
          .exactOptional(),
        validation_minimum: z
          .int()
          .min(-2147483648)
          .max(2147483647)
          .nullable()
          .meta({ description: 'Minimum allowed value (for numeric fields)' })
          .exactOptional(),
        validation_regex: z
          .string()
          .max(500)
          .meta({
            description:
              'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
          })
          .exactOptional(),
        weight: z
          .int()
          .min(0)
          .max(32767)
          .meta({ description: 'Fields with higher weights appear lower in a form.' })
          .exactOptional(),
      }),
    )
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasCustomLinks: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        content_types: z.string().exactOptional(),
        name: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        link_text: z.string().exactOptional(),
        link_url: z.string().exactOptional(),
        weight: z.string().exactOptional(),
        group_name: z.string().exactOptional(),
        new_window: z.string().exactOptional(),
        q: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        content_types__n: z.string().exactOptional(),
        content_types__ic: z.string().exactOptional(),
        content_types__nic: z.string().exactOptional(),
        content_types__iew: z.string().exactOptional(),
        content_types__niew: z.string().exactOptional(),
        content_types__isw: z.string().exactOptional(),
        content_types__nisw: z.string().exactOptional(),
        content_types__ie: z.string().exactOptional(),
        content_types__nie: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        link_text__n: z.string().exactOptional(),
        link_text__ic: z.string().exactOptional(),
        link_text__nic: z.string().exactOptional(),
        link_text__iew: z.string().exactOptional(),
        link_text__niew: z.string().exactOptional(),
        link_text__isw: z.string().exactOptional(),
        link_text__nisw: z.string().exactOptional(),
        link_text__ie: z.string().exactOptional(),
        link_text__nie: z.string().exactOptional(),
        link_url__n: z.string().exactOptional(),
        link_url__ic: z.string().exactOptional(),
        link_url__nic: z.string().exactOptional(),
        link_url__iew: z.string().exactOptional(),
        link_url__niew: z.string().exactOptional(),
        link_url__isw: z.string().exactOptional(),
        link_url__nisw: z.string().exactOptional(),
        link_url__ie: z.string().exactOptional(),
        link_url__nie: z.string().exactOptional(),
        weight__n: z.string().exactOptional(),
        weight__lte: z.string().exactOptional(),
        weight__lt: z.string().exactOptional(),
        weight__gte: z.string().exactOptional(),
        weight__gt: z.string().exactOptional(),
        group_name__n: z.string().exactOptional(),
        group_name__ic: z.string().exactOptional(),
        group_name__nic: z.string().exactOptional(),
        group_name__iew: z.string().exactOptional(),
        group_name__niew: z.string().exactOptional(),
        group_name__isw: z.string().exactOptional(),
        group_name__nisw: z.string().exactOptional(),
        group_name__ie: z.string().exactOptional(),
        group_name__nie: z.string().exactOptional(),
        group_name__empty: z.string().exactOptional(),
        content_type_id__n: z.string().exactOptional(),
        content_type_id__lte: z.string().exactOptional(),
        content_type_id__lt: z.string().exactOptional(),
        content_type_id__gte: z.string().exactOptional(),
        content_type_id__gt: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(CustomLinkSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasCustomLinks: t.procedure
    .input(CustomLinkSchema)
    .output(CustomLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasCustomLinks: t.procedure
    .input(CustomLinkSchema)
    .output(CustomLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasCustomLinks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasCustomLinks: t.procedure
    .input(CustomLinkSchema)
    .output(CustomLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasCustomLinksId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(CustomLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasCustomLinksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        button_class: z
          .enum([
            'outline-dark',
            'blue',
            'indigo',
            'purple',
            'pink',
            'red',
            'orange',
            'yellow',
            'green',
            'teal',
            'cyan',
            'gray',
            'black',
            'white',
            'ghost-dark',
          ])
          .meta({
            description:
              'The class of the first link in a group will be used for the dropdown button',
          })
          .exactOptional(),
        content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        group_name: z
          .string()
          .max(50)
          .meta({ description: 'Links with the same group will appear as a dropdown menu' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_text: z.string().min(1).meta({ description: 'Jinja2 template code for link text' }),
        link_url: z.string().min(1).meta({ description: 'Jinja2 template code for link URL' }),
        name: z.string().min(1).max(100),
        new_window: z
          .boolean()
          .meta({ description: 'Force link to open in a new window' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(CustomLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasCustomLinksId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasCustomLinksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        button_class: z
          .enum([
            'outline-dark',
            'blue',
            'indigo',
            'purple',
            'pink',
            'red',
            'orange',
            'yellow',
            'green',
            'teal',
            'cyan',
            'gray',
            'black',
            'white',
            'ghost-dark',
          ])
          .meta({
            description:
              'The class of the first link in a group will be used for the dropdown button',
          })
          .exactOptional(),
        content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        group_name: z
          .string()
          .max(50)
          .meta({ description: 'Links with the same group will appear as a dropdown menu' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_text: z.string().min(1).meta({ description: 'Jinja2 template code for link text' }),
        link_url: z.string().min(1).meta({ description: 'Jinja2 template code for link URL' }),
        name: z.string().min(1).max(100),
        new_window: z
          .boolean()
          .meta({ description: 'Force link to open in a new window' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(CustomLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasExportTemplates: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        content_types: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        content_types__n: z.string().exactOptional(),
        content_types__ic: z.string().exactOptional(),
        content_types__nic: z.string().exactOptional(),
        content_types__iew: z.string().exactOptional(),
        content_types__niew: z.string().exactOptional(),
        content_types__isw: z.string().exactOptional(),
        content_types__nisw: z.string().exactOptional(),
        content_types__ie: z.string().exactOptional(),
        content_types__nie: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        content_type_id__n: z.string().exactOptional(),
        content_type_id__lte: z.string().exactOptional(),
        content_type_id__lt: z.string().exactOptional(),
        content_type_id__gte: z.string().exactOptional(),
        content_type_id__gt: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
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
  putExtrasExportTemplates: t.procedure
    .input(ExportTemplateSchema)
    .output(ExportTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasExportTemplates: t.procedure
    .input(ExportTemplateSchema)
    .output(ExportTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasExportTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasExportTemplates: t.procedure
    .input(ExportTemplateSchema)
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
        as_attachment: z
          .boolean()
          .meta({ description: 'Download file as attachment' })
          .exactOptional(),
        content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        file_extension: z
          .string()
          .max(15)
          .meta({ description: 'Extension to append to the rendered filename' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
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
              'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          }),
        url: z.url().meta({ readOnly: true }).exactOptional(),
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
        as_attachment: z
          .boolean()
          .meta({ description: 'Download file as attachment' })
          .exactOptional(),
        content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        file_extension: z
          .string()
          .max(15)
          .meta({ description: 'Extension to append to the rendered filename' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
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
              'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          }),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ExportTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasImageAttachments: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        object_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        q: z.string().exactOptional(),
        created: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        content_type_id__n: z.string().exactOptional(),
        object_id__n: z.string().exactOptional(),
        object_id__lte: z.string().exactOptional(),
        object_id__lt: z.string().exactOptional(),
        object_id__gte: z.string().exactOptional(),
        object_id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        content_type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasImageAttachments: t.procedure
    .input(ImageAttachmentSchema)
    .output(ImageAttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasImageAttachments: t.procedure
    .input(ImageAttachmentSchema)
    .output(ImageAttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasImageAttachments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasImageAttachments: t.procedure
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
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        image: z.url().meta({ readOnly: true }).exactOptional(),
        image_height: z.int().min(0).max(32767),
        image_width: z.int().min(0).max(32767),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().max(50).exactOptional(),
        object_id: z.int().min(0).max(9223372036854776000),
        parent: z.object({}).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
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
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        image: z.url().meta({ readOnly: true }).exactOptional(),
        image_height: z.int().min(0).max(32767),
        image_width: z.int().min(0).max(32767),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().max(50).exactOptional(),
        object_id: z.int().min(0).max(9223372036854776000),
        parent: z.object({}).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ImageAttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasJobResults: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        interval: z.string().exactOptional(),
        status: z.string().exactOptional(),
        user: z.string().exactOptional(),
        obj_type: z.string().exactOptional(),
        name: z.string().exactOptional(),
        q: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__before: z.string().exactOptional(),
        created__after: z.string().exactOptional(),
        scheduled: z.string().exactOptional(),
        scheduled__before: z.string().exactOptional(),
        scheduled__after: z.string().exactOptional(),
        started: z.string().exactOptional(),
        started__before: z.string().exactOptional(),
        started__after: z.string().exactOptional(),
        completed: z.string().exactOptional(),
        completed__before: z.string().exactOptional(),
        completed__after: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        interval__n: z.string().exactOptional(),
        interval__lte: z.string().exactOptional(),
        interval__lt: z.string().exactOptional(),
        interval__gte: z.string().exactOptional(),
        interval__gt: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
        obj_type__n: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(JobResultSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasJobResultsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(JobResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasJournalEntries: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        assigned_object_type_id: z.string().exactOptional(),
        assigned_object_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        kind: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        assigned_object_type: z.string().exactOptional(),
        created_by_id: z.string().exactOptional(),
        created_by: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        assigned_object_type_id__n: z.string().exactOptional(),
        assigned_object_id__n: z.string().exactOptional(),
        assigned_object_id__lte: z.string().exactOptional(),
        assigned_object_id__lt: z.string().exactOptional(),
        assigned_object_id__gte: z.string().exactOptional(),
        assigned_object_id__gt: z.string().exactOptional(),
        kind__n: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        assigned_object_type__n: z.string().exactOptional(),
        created_by_id__n: z.string().exactOptional(),
        created_by__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(JournalEntrySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasJournalEntries: t.procedure
    .input(WritableJournalEntrySchema)
    .output(JournalEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasJournalEntries: t.procedure
    .input(WritableJournalEntrySchema)
    .output(JournalEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasJournalEntries: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasJournalEntries: t.procedure
    .input(WritableJournalEntrySchema)
    .output(JournalEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasJournalEntriesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(JournalEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasJournalEntriesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
        assigned_object_id: z.int().min(0).max(9223372036854776000),
        assigned_object_type: z.string(),
        comments: z.string().min(1),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        created_by: z.int().nullable().exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        kind: z.enum(['info', 'success', 'warning', 'danger']).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(JournalEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasJournalEntriesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasJournalEntriesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
        assigned_object_id: z.int().min(0).max(9223372036854776000),
        assigned_object_type: z.string(),
        comments: z.string().min(1),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        created_by: z.int().nullable().exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        kind: z.enum(['info', 'success', 'warning', 'danger']).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(JournalEntrySchema)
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
        changed_object_type_id: z.string().exactOptional(),
        changed_object_id: z.string().exactOptional(),
        object_repr: z.string().exactOptional(),
        q: z.string().exactOptional(),
        time: z.string().exactOptional(),
        changed_object_type: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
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
        user_name__empty: z.string().exactOptional(),
        action__n: z.string().exactOptional(),
        changed_object_type_id__n: z.string().exactOptional(),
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
        object_repr__empty: z.string().exactOptional(),
        changed_object_type__n: z.string().exactOptional(),
        user_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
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
  getExtrasSavedFilters: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        content_types: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        shared: z.string().exactOptional(),
        weight: z.string().exactOptional(),
        q: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        user: z.string().exactOptional(),
        usable: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        content_types__n: z.string().exactOptional(),
        content_types__ic: z.string().exactOptional(),
        content_types__nic: z.string().exactOptional(),
        content_types__iew: z.string().exactOptional(),
        content_types__niew: z.string().exactOptional(),
        content_types__isw: z.string().exactOptional(),
        content_types__nisw: z.string().exactOptional(),
        content_types__ie: z.string().exactOptional(),
        content_types__nie: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        weight__n: z.string().exactOptional(),
        weight__lte: z.string().exactOptional(),
        weight__lt: z.string().exactOptional(),
        weight__gte: z.string().exactOptional(),
        weight__gt: z.string().exactOptional(),
        content_type_id__n: z.string().exactOptional(),
        content_type_id__lte: z.string().exactOptional(),
        content_type_id__lt: z.string().exactOptional(),
        content_type_id__gte: z.string().exactOptional(),
        content_type_id__gt: z.string().exactOptional(),
        user_id__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(SavedFilterSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasSavedFilters: t.procedure
    .input(SavedFilterSchema)
    .output(SavedFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasSavedFilters: t.procedure
    .input(SavedFilterSchema)
    .output(SavedFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasSavedFilters: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasSavedFilters: t.procedure
    .input(SavedFilterSchema)
    .output(SavedFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasSavedFiltersId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(SavedFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasSavedFiltersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parameters: z.object({}),
        shared: z.boolean().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user: z.int().nullable().exactOptional(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(SavedFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasSavedFiltersId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasSavedFiltersId: t.procedure
    .input(
      z.object({
        id: z.int(),
        content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parameters: z.object({}),
        shared: z.boolean().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user: z.int().nullable().exactOptional(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(SavedFilterSchema)
    .mutation(() => {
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
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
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
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
        color__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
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
  putExtrasTags: t.procedure
    .input(TagSchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasTags: t.procedure
    .input(TagSchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasTags: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasTags: t.procedure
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
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z.string().min(1).max(100),
        tagged_items: z.int().meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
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
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z.string().min(1).max(100),
        tagged_items: z.int().meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasWebhooks: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type_create: z.string().exactOptional(),
        type_update: z.string().exactOptional(),
        type_delete: z.string().exactOptional(),
        payload_url: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        http_method: z.string().exactOptional(),
        http_content_type: z.string().exactOptional(),
        secret: z.string().exactOptional(),
        ssl_verification: z.string().exactOptional(),
        ca_file_path: z.string().exactOptional(),
        q: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        content_types: z.string().exactOptional(),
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
        name__empty: z.string().exactOptional(),
        payload_url__n: z.string().exactOptional(),
        payload_url__ic: z.string().exactOptional(),
        payload_url__nic: z.string().exactOptional(),
        payload_url__iew: z.string().exactOptional(),
        payload_url__niew: z.string().exactOptional(),
        payload_url__isw: z.string().exactOptional(),
        payload_url__nisw: z.string().exactOptional(),
        payload_url__ie: z.string().exactOptional(),
        payload_url__nie: z.string().exactOptional(),
        payload_url__empty: z.string().exactOptional(),
        http_method__n: z.string().exactOptional(),
        http_content_type__n: z.string().exactOptional(),
        http_content_type__ic: z.string().exactOptional(),
        http_content_type__nic: z.string().exactOptional(),
        http_content_type__iew: z.string().exactOptional(),
        http_content_type__niew: z.string().exactOptional(),
        http_content_type__isw: z.string().exactOptional(),
        http_content_type__nisw: z.string().exactOptional(),
        http_content_type__ie: z.string().exactOptional(),
        http_content_type__nie: z.string().exactOptional(),
        http_content_type__empty: z.string().exactOptional(),
        secret__n: z.string().exactOptional(),
        secret__ic: z.string().exactOptional(),
        secret__nic: z.string().exactOptional(),
        secret__iew: z.string().exactOptional(),
        secret__niew: z.string().exactOptional(),
        secret__isw: z.string().exactOptional(),
        secret__nisw: z.string().exactOptional(),
        secret__ie: z.string().exactOptional(),
        secret__nie: z.string().exactOptional(),
        secret__empty: z.string().exactOptional(),
        ca_file_path__n: z.string().exactOptional(),
        ca_file_path__ic: z.string().exactOptional(),
        ca_file_path__nic: z.string().exactOptional(),
        ca_file_path__iew: z.string().exactOptional(),
        ca_file_path__niew: z.string().exactOptional(),
        ca_file_path__isw: z.string().exactOptional(),
        ca_file_path__nisw: z.string().exactOptional(),
        ca_file_path__ie: z.string().exactOptional(),
        ca_file_path__nie: z.string().exactOptional(),
        ca_file_path__empty: z.string().exactOptional(),
        content_type_id__n: z.string().exactOptional(),
        content_type_id__lte: z.string().exactOptional(),
        content_type_id__lt: z.string().exactOptional(),
        content_type_id__gte: z.string().exactOptional(),
        content_type_id__gt: z.string().exactOptional(),
        content_types__n: z.string().exactOptional(),
        content_types__ic: z.string().exactOptional(),
        content_types__nic: z.string().exactOptional(),
        content_types__iew: z.string().exactOptional(),
        content_types__niew: z.string().exactOptional(),
        content_types__isw: z.string().exactOptional(),
        content_types__nisw: z.string().exactOptional(),
        content_types__ie: z.string().exactOptional(),
        content_types__nie: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(WebhookSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasWebhooks: t.procedure
    .input(WebhookSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasWebhooks: t.procedure
    .input(WebhookSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasWebhooks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasWebhooks: t.procedure
    .input(WebhookSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasWebhooksId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasWebhooksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        additional_headers: z
          .string()
          .meta({
            description:
              'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
          })
          .exactOptional(),
        body_template: z
          .string()
          .meta({
            description:
              'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
          })
          .exactOptional(),
        ca_file_path: z
          .string()
          .max(4096)
          .nullable()
          .meta({
            description:
              'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
          })
          .exactOptional(),
        conditions: z
          .object({})
          .nullable()
          .meta({
            description:
              'A set of conditions which determine whether the webhook will be generated.',
          })
          .exactOptional(),
        content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        http_content_type: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
          })
          .exactOptional(),
        http_method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(150),
        payload_url: z
          .string()
          .min(1)
          .max(500)
          .meta({
            description:
              'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
          }),
        secret: z
          .string()
          .max(255)
          .meta({
            description:
              "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
          })
          .exactOptional(),
        ssl_verification: z
          .boolean()
          .meta({ description: 'Enable SSL certificate verification. Disable with caution!' })
          .exactOptional(),
        type_create: z
          .boolean()
          .meta({ description: 'Call this webhook when a matching object is created.' })
          .exactOptional(),
        type_delete: z
          .boolean()
          .meta({ description: 'Call this webhook when a matching object is deleted.' })
          .exactOptional(),
        type_update: z
          .boolean()
          .meta({ description: 'Call this webhook when a matching object is updated.' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasWebhooksId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasWebhooksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        additional_headers: z
          .string()
          .meta({
            description:
              'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
          })
          .exactOptional(),
        body_template: z
          .string()
          .meta({
            description:
              'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
          })
          .exactOptional(),
        ca_file_path: z
          .string()
          .max(4096)
          .nullable()
          .meta({
            description:
              'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
          })
          .exactOptional(),
        conditions: z
          .object({})
          .nullable()
          .meta({
            description:
              'A set of conditions which determine whether the webhook will be generated.',
          })
          .exactOptional(),
        content_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        http_content_type: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
          })
          .exactOptional(),
        http_method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(150),
        payload_url: z
          .string()
          .min(1)
          .max(500)
          .meta({
            description:
              'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
          }),
        secret: z
          .string()
          .max(255)
          .meta({
            description:
              "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
          })
          .exactOptional(),
        ssl_verification: z
          .boolean()
          .meta({ description: 'Enable SSL certificate verification. Disable with caution!' })
          .exactOptional(),
        type_create: z
          .boolean()
          .meta({ description: 'Call this webhook when a matching object is created.' })
          .exactOptional(),
        type_delete: z
          .boolean()
          .meta({ description: 'Call this webhook when a matching object is deleted.' })
          .exactOptional(),
        type_update: z
          .boolean()
          .meta({ description: 'Call this webhook when a matching object is updated.' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
