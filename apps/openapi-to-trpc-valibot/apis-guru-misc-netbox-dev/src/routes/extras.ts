import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          is_active: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_group: v.string(),
          site_group_id: v.string(),
          site_id: v.string(),
          site: v.string(),
          location_id: v.string(),
          location: v.string(),
          device_type_id: v.string(),
          role_id: v.string(),
          role: v.string(),
          platform_id: v.string(),
          platform: v.string(),
          cluster_type_id: v.string(),
          cluster_type: v.string(),
          cluster_group_id: v.string(),
          cluster_group: v.string(),
          cluster_id: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          tag_id: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_group__n: v.string(),
          site_group_id__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          location_id__n: v.string(),
          location__n: v.string(),
          device_type_id__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          platform_id__n: v.string(),
          platform__n: v.string(),
          cluster_type_id__n: v.string(),
          cluster_type__n: v.string(),
          cluster_group_id__n: v.string(),
          cluster_group__n: v.string(),
          cluster_id__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          tag_id__n: v.string(),
          tag__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ConfigContextSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ConfigContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasConfigContextsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cluster_groups: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        cluster_types: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        clusters: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        data: v.object({}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_types: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        is_active: v.optional(v.boolean()),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        platforms: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        regions: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        site_groups: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        sites: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[-\w]+$/))),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tenant_groups: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tenants: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      }),
    )
    .output(ConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasConfigContextsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasConfigContextsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cluster_groups: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        cluster_types: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        clusters: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        data: v.object({}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_types: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        is_active: v.optional(v.boolean()),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        platforms: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        regions: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        site_groups: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        sites: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[-\w]+$/))),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tenant_groups: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tenants: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      }),
    )
    .output(ConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasContentTypes: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.number(),
          app_label: v.string(),
          model: v.string(),
          q: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ContentTypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasContentTypesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ContentTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasCustomFields: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          content_types: v.string(),
          name: v.string(),
          group_name: v.string(),
          required: v.string(),
          search_weight: v.string(),
          filter_logic: v.string(),
          ui_visibility: v.string(),
          weight: v.string(),
          description: v.string(),
          q: v.string(),
          type: v.string(),
          content_type_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          content_types__n: v.string(),
          content_types__ic: v.string(),
          content_types__nic: v.string(),
          content_types__iew: v.string(),
          content_types__niew: v.string(),
          content_types__isw: v.string(),
          content_types__nisw: v.string(),
          content_types__ie: v.string(),
          content_types__nie: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          group_name__n: v.string(),
          group_name__ic: v.string(),
          group_name__nic: v.string(),
          group_name__iew: v.string(),
          group_name__niew: v.string(),
          group_name__isw: v.string(),
          group_name__nisw: v.string(),
          group_name__ie: v.string(),
          group_name__nie: v.string(),
          group_name__empty: v.string(),
          search_weight__n: v.string(),
          search_weight__lte: v.string(),
          search_weight__lt: v.string(),
          search_weight__gte: v.string(),
          search_weight__gt: v.string(),
          filter_logic__n: v.string(),
          ui_visibility__n: v.string(),
          weight__n: v.string(),
          weight__lte: v.string(),
          weight__lt: v.string(),
          weight__gte: v.string(),
          weight__gt: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          type__n: v.string(),
          content_type_id__n: v.string(),
          content_type_id__lte: v.string(),
          content_type_id__lt: v.string(),
          content_type_id__gte: v.string(),
          content_type_id__gt: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(CustomFieldSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(CustomFieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasCustomFieldsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        choices: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)))),
            v.description('Comma-separated list of available choices (for selection fields)'),
          ),
        ),
        content_types: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        data_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        default: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        filter_logic: v.optional(
          v.pipe(
            v.picklist(['disabled', 'loose', 'exact']),
            v.description(
              'Loose matches any instance of a given string; exact matches the entire field.',
            ),
          ),
        ),
        group_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Custom fields within the same group will be displayed together'),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              "Name of the field as displayed to users (if not provided, the field's name will be used)",
            ),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Internal field name'),
        ),
        object_type: v.optional(v.string()),
        required: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, this field is required when creating new objects or editing an existing object.',
            ),
          ),
        ),
        search_weight: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
            v.description(
              'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('The type of data this custom field holds'),
          ),
        ),
        ui_visibility: v.optional(
          v.pipe(
            v.picklist(['read-write', 'read-only', 'hidden']),
            v.description('Specifies the visibility of custom field in the UI'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        validation_maximum: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Maximum allowed value (for numeric fields)'),
          ),
        ),
        validation_minimum: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Minimum allowed value (for numeric fields)'),
          ),
        ),
        validation_regex: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
            ),
          ),
        ),
        weight: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
            v.description('Fields with higher weights appear lower in a form.'),
          ),
        ),
      }),
    )
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasCustomFieldsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasCustomFieldsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        choices: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)))),
            v.description('Comma-separated list of available choices (for selection fields)'),
          ),
        ),
        content_types: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        data_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        default: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        filter_logic: v.optional(
          v.pipe(
            v.picklist(['disabled', 'loose', 'exact']),
            v.description(
              'Loose matches any instance of a given string; exact matches the entire field.',
            ),
          ),
        ),
        group_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Custom fields within the same group will be displayed together'),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              "Name of the field as displayed to users (if not provided, the field's name will be used)",
            ),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Internal field name'),
        ),
        object_type: v.optional(v.string()),
        required: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, this field is required when creating new objects or editing an existing object.',
            ),
          ),
        ),
        search_weight: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
            v.description(
              'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('The type of data this custom field holds'),
          ),
        ),
        ui_visibility: v.optional(
          v.pipe(
            v.picklist(['read-write', 'read-only', 'hidden']),
            v.description('Specifies the visibility of custom field in the UI'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        validation_maximum: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Maximum allowed value (for numeric fields)'),
          ),
        ),
        validation_minimum: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Minimum allowed value (for numeric fields)'),
          ),
        ),
        validation_regex: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
            ),
          ),
        ),
        weight: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
            v.description('Fields with higher weights appear lower in a form.'),
          ),
        ),
      }),
    )
    .output(CustomFieldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasCustomLinks: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          content_types: v.string(),
          name: v.string(),
          enabled: v.string(),
          link_text: v.string(),
          link_url: v.string(),
          weight: v.string(),
          group_name: v.string(),
          new_window: v.string(),
          q: v.string(),
          content_type_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          content_types__n: v.string(),
          content_types__ic: v.string(),
          content_types__nic: v.string(),
          content_types__iew: v.string(),
          content_types__niew: v.string(),
          content_types__isw: v.string(),
          content_types__nisw: v.string(),
          content_types__ie: v.string(),
          content_types__nie: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          link_text__n: v.string(),
          link_text__ic: v.string(),
          link_text__nic: v.string(),
          link_text__iew: v.string(),
          link_text__niew: v.string(),
          link_text__isw: v.string(),
          link_text__nisw: v.string(),
          link_text__ie: v.string(),
          link_text__nie: v.string(),
          link_url__n: v.string(),
          link_url__ic: v.string(),
          link_url__nic: v.string(),
          link_url__iew: v.string(),
          link_url__niew: v.string(),
          link_url__isw: v.string(),
          link_url__nisw: v.string(),
          link_url__ie: v.string(),
          link_url__nie: v.string(),
          weight__n: v.string(),
          weight__lte: v.string(),
          weight__lt: v.string(),
          weight__gte: v.string(),
          weight__gt: v.string(),
          group_name__n: v.string(),
          group_name__ic: v.string(),
          group_name__nic: v.string(),
          group_name__iew: v.string(),
          group_name__niew: v.string(),
          group_name__isw: v.string(),
          group_name__nisw: v.string(),
          group_name__ie: v.string(),
          group_name__nie: v.string(),
          group_name__empty: v.string(),
          content_type_id__n: v.string(),
          content_type_id__lte: v.string(),
          content_type_id__lt: v.string(),
          content_type_id__gte: v.string(),
          content_type_id__gt: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(CustomLinkSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(CustomLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasCustomLinksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        button_class: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'The class of the first link in a group will be used for the dropdown button',
            ),
          ),
        ),
        content_types: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        enabled: v.optional(v.boolean()),
        group_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Links with the same group will appear as a dropdown menu'),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_text: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Jinja2 template code for link text'),
        ),
        link_url: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Jinja2 template code for link URL'),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        new_window: v.optional(
          v.pipe(v.boolean(), v.description('Force link to open in a new window')),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      }),
    )
    .output(CustomLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasCustomLinksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasCustomLinksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        button_class: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'The class of the first link in a group will be used for the dropdown button',
            ),
          ),
        ),
        content_types: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        enabled: v.optional(v.boolean()),
        group_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Links with the same group will appear as a dropdown menu'),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        link_text: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Jinja2 template code for link text'),
        ),
        link_url: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Jinja2 template code for link URL'),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        new_window: v.optional(
          v.pipe(v.boolean(), v.description('Force link to open in a new window')),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      }),
    )
    .output(CustomLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasExportTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          content_types: v.string(),
          name: v.string(),
          description: v.string(),
          q: v.string(),
          content_type_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          content_types__n: v.string(),
          content_types__ic: v.string(),
          content_types__nic: v.string(),
          content_types__iew: v.string(),
          content_types__niew: v.string(),
          content_types__isw: v.string(),
          content_types__nisw: v.string(),
          content_types__ie: v.string(),
          content_types__nie: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          content_type_id__n: v.string(),
          content_type_id__lte: v.string(),
          content_type_id__lt: v.string(),
          content_type_id__gte: v.string(),
          content_type_id__gt: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ExportTemplateSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ExportTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasExportTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        as_attachment: v.optional(
          v.pipe(v.boolean(), v.description('Download file as attachment')),
        ),
        content_types: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        file_extension: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(15)),
            v.description('Extension to append to the rendered filename'),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mime_type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Defaults to <code>text/plain</code>'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        template_code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(ExportTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasExportTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasExportTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        as_attachment: v.optional(
          v.pipe(v.boolean(), v.description('Download file as attachment')),
        ),
        content_types: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        file_extension: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(15)),
            v.description('Extension to append to the rendered filename'),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mime_type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Defaults to <code>text/plain</code>'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        template_code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(ExportTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasImageAttachments: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          content_type_id: v.string(),
          object_id: v.string(),
          name: v.string(),
          q: v.string(),
          created: v.string(),
          content_type: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          content_type_id__n: v.string(),
          object_id__n: v.string(),
          object_id__lte: v.string(),
          object_id__lt: v.string(),
          object_id__gte: v.string(),
          object_id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          content_type__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ImageAttachmentSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ImageAttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasImageAttachmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        content_type: v.string(),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        image_height: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
        image_width: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        parent: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(ImageAttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasImageAttachmentsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasImageAttachmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        content_type: v.string(),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        image_height: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
        image_width: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        parent: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(ImageAttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasJobResults: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          interval: v.string(),
          status: v.string(),
          user: v.string(),
          obj_type: v.string(),
          name: v.string(),
          q: v.string(),
          created: v.string(),
          created__before: v.string(),
          created__after: v.string(),
          scheduled: v.string(),
          scheduled__before: v.string(),
          scheduled__after: v.string(),
          started: v.string(),
          started__before: v.string(),
          started__after: v.string(),
          completed: v.string(),
          completed__before: v.string(),
          completed__after: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          interval__n: v.string(),
          interval__lte: v.string(),
          interval__lt: v.string(),
          interval__gte: v.string(),
          interval__gt: v.string(),
          status__n: v.string(),
          user__n: v.string(),
          obj_type__n: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(JobResultSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasJobResultsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(JobResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasJournalEntries: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          assigned_object_type_id: v.string(),
          assigned_object_id: v.string(),
          created: v.string(),
          kind: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          assigned_object_type: v.string(),
          created_by_id: v.string(),
          created_by: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          assigned_object_type_id__n: v.string(),
          assigned_object_id__n: v.string(),
          assigned_object_id__lte: v.string(),
          assigned_object_id__lt: v.string(),
          assigned_object_id__gte: v.string(),
          assigned_object_id__gt: v.string(),
          kind__n: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          assigned_object_type__n: v.string(),
          created_by_id__n: v.string(),
          created_by__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(JournalEntrySchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(JournalEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasJournalEntriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        assigned_object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
        assigned_object_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
        assigned_object_type: v.string(),
        comments: v.pipe(v.string(), v.minCodePoints(1)),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        custom_fields: v.optional(v.object({}), {}),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        kind: v.optional(v.picklist(['info', 'success', 'warning', 'danger'])),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(JournalEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasJournalEntriesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasJournalEntriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        assigned_object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
        assigned_object_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
        assigned_object_type: v.string(),
        comments: v.pipe(v.string(), v.minCodePoints(1)),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        custom_fields: v.optional(v.object({}), {}),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        kind: v.optional(v.picklist(['info', 'success', 'warning', 'danger'])),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(v.array(NestedTagSchema)),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(JournalEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasObjectChanges: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          user: v.string(),
          user_name: v.string(),
          request_id: v.string(),
          action: v.string(),
          changed_object_type_id: v.string(),
          changed_object_id: v.string(),
          object_repr: v.string(),
          q: v.string(),
          time: v.string(),
          changed_object_type: v.string(),
          user_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          user__n: v.string(),
          user_name__n: v.string(),
          user_name__ic: v.string(),
          user_name__nic: v.string(),
          user_name__iew: v.string(),
          user_name__niew: v.string(),
          user_name__isw: v.string(),
          user_name__nisw: v.string(),
          user_name__ie: v.string(),
          user_name__nie: v.string(),
          user_name__empty: v.string(),
          action__n: v.string(),
          changed_object_type_id__n: v.string(),
          changed_object_id__n: v.string(),
          changed_object_id__lte: v.string(),
          changed_object_id__lt: v.string(),
          changed_object_id__gte: v.string(),
          changed_object_id__gt: v.string(),
          object_repr__n: v.string(),
          object_repr__ic: v.string(),
          object_repr__nic: v.string(),
          object_repr__iew: v.string(),
          object_repr__niew: v.string(),
          object_repr__isw: v.string(),
          object_repr__nisw: v.string(),
          object_repr__ie: v.string(),
          object_repr__nie: v.string(),
          object_repr__empty: v.string(),
          changed_object_type__n: v.string(),
          user_id__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ObjectChangeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasObjectChangesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ObjectChangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasReports: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasReportsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postExtrasReportsIdRun: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasSavedFilters: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          content_types: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          enabled: v.string(),
          shared: v.string(),
          weight: v.string(),
          q: v.string(),
          content_type_id: v.string(),
          user_id: v.string(),
          user: v.string(),
          usable: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          content_types__n: v.string(),
          content_types__ic: v.string(),
          content_types__nic: v.string(),
          content_types__iew: v.string(),
          content_types__niew: v.string(),
          content_types__isw: v.string(),
          content_types__nisw: v.string(),
          content_types__ie: v.string(),
          content_types__nie: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          weight__n: v.string(),
          weight__lte: v.string(),
          weight__lt: v.string(),
          weight__gte: v.string(),
          weight__gt: v.string(),
          content_type_id__n: v.string(),
          content_type_id__lte: v.string(),
          content_type_id__lt: v.string(),
          content_type_id__gte: v.string(),
          content_type_id__gt: v.string(),
          user_id__n: v.string(),
          user__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(SavedFilterSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(SavedFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasSavedFiltersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        content_types: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        enabled: v.optional(v.boolean()),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        parameters: v.object({}),
        shared: v.optional(v.boolean()),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        user: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      }),
    )
    .output(SavedFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasSavedFiltersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasSavedFiltersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        content_types: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        enabled: v.optional(v.boolean()),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        parameters: v.object({}),
        shared: v.optional(v.boolean()),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        user: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      }),
    )
    .output(SavedFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasScripts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasScriptsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasTags: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          color: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          content_type: v.string(),
          content_type_id: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          color__n: v.string(),
          color__ic: v.string(),
          color__nic: v.string(),
          color__iew: v.string(),
          color__niew: v.string(),
          color__isw: v.string(),
          color__nisw: v.string(),
          color__ie: v.string(),
          color__nie: v.string(),
          color__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(TagSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasTagsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        slug: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        tagged_items: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasTagsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasTagsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        slug: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        tagged_items: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasWebhooks: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          type_create: v.string(),
          type_update: v.string(),
          type_delete: v.string(),
          payload_url: v.string(),
          enabled: v.string(),
          http_method: v.string(),
          http_content_type: v.string(),
          secret: v.string(),
          ssl_verification: v.string(),
          ca_file_path: v.string(),
          q: v.string(),
          content_type_id: v.string(),
          content_types: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          payload_url__n: v.string(),
          payload_url__ic: v.string(),
          payload_url__nic: v.string(),
          payload_url__iew: v.string(),
          payload_url__niew: v.string(),
          payload_url__isw: v.string(),
          payload_url__nisw: v.string(),
          payload_url__ie: v.string(),
          payload_url__nie: v.string(),
          payload_url__empty: v.string(),
          http_method__n: v.string(),
          http_content_type__n: v.string(),
          http_content_type__ic: v.string(),
          http_content_type__nic: v.string(),
          http_content_type__iew: v.string(),
          http_content_type__niew: v.string(),
          http_content_type__isw: v.string(),
          http_content_type__nisw: v.string(),
          http_content_type__ie: v.string(),
          http_content_type__nie: v.string(),
          http_content_type__empty: v.string(),
          secret__n: v.string(),
          secret__ic: v.string(),
          secret__nic: v.string(),
          secret__iew: v.string(),
          secret__niew: v.string(),
          secret__isw: v.string(),
          secret__nisw: v.string(),
          secret__ie: v.string(),
          secret__nie: v.string(),
          secret__empty: v.string(),
          ca_file_path__n: v.string(),
          ca_file_path__ic: v.string(),
          ca_file_path__nic: v.string(),
          ca_file_path__iew: v.string(),
          ca_file_path__niew: v.string(),
          ca_file_path__isw: v.string(),
          ca_file_path__nisw: v.string(),
          ca_file_path__ie: v.string(),
          ca_file_path__nie: v.string(),
          ca_file_path__empty: v.string(),
          content_type_id__n: v.string(),
          content_type_id__lte: v.string(),
          content_type_id__lt: v.string(),
          content_type_id__gte: v.string(),
          content_type_id__gt: v.string(),
          content_types__n: v.string(),
          content_types__ic: v.string(),
          content_types__nic: v.string(),
          content_types__iew: v.string(),
          content_types__niew: v.string(),
          content_types__isw: v.string(),
          content_types__nisw: v.string(),
          content_types__ie: v.string(),
          content_types__nie: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(WebhookSchema),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasWebhooksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        additional_headers: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
            ),
          ),
        ),
        body_template: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
            ),
          ),
        ),
        ca_file_path: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
            v.description(
              'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
            ),
          ),
        ),
        conditions: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'A set of conditions which determine whether the webhook will be generated.',
            ),
          ),
        ),
        content_types: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        enabled: v.optional(v.boolean()),
        http_content_type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description(
              'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
            ),
          ),
        ),
        http_method: v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
        payload_url: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
          ),
        ),
        secret: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
            ),
          ),
        ),
        ssl_verification: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable SSL certificate verification. Disable with caution!'),
          ),
        ),
        type_create: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Call this webhook when a matching object is created.'),
          ),
        ),
        type_delete: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Call this webhook when a matching object is deleted.'),
          ),
        ),
        type_update: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Call this webhook when a matching object is updated.'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasWebhooksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasWebhooksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        additional_headers: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
            ),
          ),
        ),
        body_template: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
            ),
          ),
        ),
        ca_file_path: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(4096))),
            v.description(
              'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
            ),
          ),
        ),
        conditions: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'A set of conditions which determine whether the webhook will be generated.',
            ),
          ),
        ),
        content_types: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        enabled: v.optional(v.boolean()),
        http_content_type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description(
              'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
            ),
          ),
        ),
        http_method: v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
        last_updated: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
        payload_url: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
          ),
        ),
        secret: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
            ),
          ),
        ),
        ssl_verification: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable SSL certificate verification. Disable with caution!'),
          ),
        ),
        type_create: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Call this webhook when a matching object is created.'),
          ),
        ),
        type_delete: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Call this webhook when a matching object is deleted.'),
          ),
        ),
        type_update: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Call this webhook when a matching object is updated.'),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
