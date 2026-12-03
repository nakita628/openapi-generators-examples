import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          is_active: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          device_type_id: Schema.optionalKey(Schema.String),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          platform_id: Schema.optionalKey(Schema.String),
          platform: Schema.optionalKey(Schema.String),
          cluster_type_id: Schema.optionalKey(Schema.String),
          cluster_type: Schema.optionalKey(Schema.String),
          cluster_group_id: Schema.optionalKey(Schema.String),
          cluster_group: Schema.optionalKey(Schema.String),
          cluster_id: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          tag_id: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          location_id__n: Schema.optionalKey(Schema.String),
          location__n: Schema.optionalKey(Schema.String),
          device_type_id__n: Schema.optionalKey(Schema.String),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          platform_id__n: Schema.optionalKey(Schema.String),
          platform__n: Schema.optionalKey(Schema.String),
          cluster_type_id__n: Schema.optionalKey(Schema.String),
          cluster_type__n: Schema.optionalKey(Schema.String),
          cluster_group_id__n: Schema.optionalKey(Schema.String),
          cluster_group__n: Schema.optionalKey(Schema.String),
          cluster_id__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          tag_id__n: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ConfigContextSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasConfigContexts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConfigContextSchema))
    .output(Schema.toStandardSchemaV1(ConfigContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasConfigContexts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConfigContextSchema))
    .output(Schema.toStandardSchemaV1(ConfigContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasConfigContexts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasConfigContexts: t.procedure
    .input(Schema.toStandardSchemaV1(WritableConfigContextSchema))
    .output(Schema.toStandardSchemaV1(ConfigContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasConfigContextsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ConfigContextSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasConfigContextsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          cluster_groups: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          cluster_types: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          clusters: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          data: Schema.Struct({}),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_types: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          is_active: Schema.optionalKey(Schema.Boolean),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          platforms: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          regions: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          roles: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          site_groups: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          sites: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[-\w]+$/))).check(
              Schema.isUnique(),
            ),
          ),
          tenant_groups: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          tenants: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          weight: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasConfigContextsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasConfigContextsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          cluster_groups: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          cluster_types: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          clusters: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          data: Schema.Struct({}),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device_types: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          is_active: Schema.optionalKey(Schema.Boolean),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          locations: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          platforms: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          regions: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          roles: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          site_groups: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          sites: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[-\w]+$/))).check(
              Schema.isUnique(),
            ),
          ),
          tenant_groups: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          tenants: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          weight: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigContextSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasContentTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          app_label: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ContentTypeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasContentTypesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ContentTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          content_types: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          group_name: Schema.optionalKey(Schema.String),
          required: Schema.optionalKey(Schema.String),
          search_weight: Schema.optionalKey(Schema.String),
          filter_logic: Schema.optionalKey(Schema.String),
          ui_visibility: Schema.optionalKey(Schema.String),
          weight: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          content_type_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          content_types__n: Schema.optionalKey(Schema.String),
          content_types__ic: Schema.optionalKey(Schema.String),
          content_types__nic: Schema.optionalKey(Schema.String),
          content_types__iew: Schema.optionalKey(Schema.String),
          content_types__niew: Schema.optionalKey(Schema.String),
          content_types__isw: Schema.optionalKey(Schema.String),
          content_types__nisw: Schema.optionalKey(Schema.String),
          content_types__ie: Schema.optionalKey(Schema.String),
          content_types__nie: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          group_name__n: Schema.optionalKey(Schema.String),
          group_name__ic: Schema.optionalKey(Schema.String),
          group_name__nic: Schema.optionalKey(Schema.String),
          group_name__iew: Schema.optionalKey(Schema.String),
          group_name__niew: Schema.optionalKey(Schema.String),
          group_name__isw: Schema.optionalKey(Schema.String),
          group_name__nisw: Schema.optionalKey(Schema.String),
          group_name__ie: Schema.optionalKey(Schema.String),
          group_name__nie: Schema.optionalKey(Schema.String),
          group_name__empty: Schema.optionalKey(Schema.String),
          search_weight__n: Schema.optionalKey(Schema.String),
          search_weight__lte: Schema.optionalKey(Schema.String),
          search_weight__lt: Schema.optionalKey(Schema.String),
          search_weight__gte: Schema.optionalKey(Schema.String),
          search_weight__gt: Schema.optionalKey(Schema.String),
          filter_logic__n: Schema.optionalKey(Schema.String),
          ui_visibility__n: Schema.optionalKey(Schema.String),
          weight__n: Schema.optionalKey(Schema.String),
          weight__lte: Schema.optionalKey(Schema.String),
          weight__lt: Schema.optionalKey(Schema.String),
          weight__gte: Schema.optionalKey(Schema.String),
          weight__gt: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          type__n: Schema.optionalKey(Schema.String),
          content_type_id__n: Schema.optionalKey(Schema.String),
          content_type_id__lte: Schema.optionalKey(Schema.String),
          content_type_id__lt: Schema.optionalKey(Schema.String),
          content_type_id__gte: Schema.optionalKey(Schema.String),
          content_type_id__gt: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(CustomFieldSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasCustomFields: t.procedure
    .input(Schema.toStandardSchemaV1(WritableCustomFieldSchema))
    .output(Schema.toStandardSchemaV1(CustomFieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasCustomFields: t.procedure
    .input(Schema.toStandardSchemaV1(WritableCustomFieldSchema))
    .output(Schema.toStandardSchemaV1(CustomFieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasCustomFields: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasCustomFields: t.procedure
    .input(Schema.toStandardSchemaV1(WritableCustomFieldSchema))
    .output(Schema.toStandardSchemaV1(CustomFieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasCustomFieldsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(CustomFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasCustomFieldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          choices: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ),
              ),
            ).annotate({
              description: 'Comma-separated list of available choices (for selection fields)',
            }),
          ),
          content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          data_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          default: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          filter_logic: Schema.optionalKey(
            Schema.Literals(['disabled', 'loose', 'exact']).annotate({
              description:
                'Loose matches any instance of a given string; exact matches the entire field.',
            }),
          ),
          group_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'Custom fields within the same group will be displayed together',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                "Name of the field as displayed to users (if not provided, the field's name will be used)",
            }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.isPattern(/^[a-z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Internal field name' }),
          object_type: Schema.optionalKey(Schema.String),
          required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, this field is required when creating new objects or editing an existing object.',
            }),
          ),
          search_weight: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ).annotate({
              description:
                'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The type of data this custom field holds' }),
          ),
          ui_visibility: Schema.optionalKey(
            Schema.Literals(['read-write', 'read-only', 'hidden']).annotate({
              description: 'Specifies the visibility of custom field in the UI',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          validation_maximum: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Maximum allowed value (for numeric fields)' }),
          ),
          validation_minimum: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Minimum allowed value (for numeric fields)' }),
          ),
          validation_regex: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description:
                'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
            }),
          ),
          weight: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ).annotate({ description: 'Fields with higher weights appear lower in a form.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasCustomFieldsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasCustomFieldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          choices: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ),
              ),
            ).annotate({
              description: 'Comma-separated list of available choices (for selection fields)',
            }),
          ),
          content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          data_type: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          default: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          filter_logic: Schema.optionalKey(
            Schema.Literals(['disabled', 'loose', 'exact']).annotate({
              description:
                'Loose matches any instance of a given string; exact matches the entire field.',
            }),
          ),
          group_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'Custom fields within the same group will be displayed together',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                "Name of the field as displayed to users (if not provided, the field's name will be used)",
            }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.isPattern(/^[a-z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Internal field name' }),
          object_type: Schema.optionalKey(Schema.String),
          required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, this field is required when creating new objects or editing an existing object.',
            }),
          ),
          search_weight: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ).annotate({
              description:
                'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The type of data this custom field holds' }),
          ),
          ui_visibility: Schema.optionalKey(
            Schema.Literals(['read-write', 'read-only', 'hidden']).annotate({
              description: 'Specifies the visibility of custom field in the UI',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          validation_maximum: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Maximum allowed value (for numeric fields)' }),
          ),
          validation_minimum: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-2147483648),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
            ).annotate({ description: 'Minimum allowed value (for numeric fields)' }),
          ),
          validation_regex: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description:
                'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
            }),
          ),
          weight: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ).annotate({ description: 'Fields with higher weights appear lower in a form.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFieldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasCustomLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          content_types: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.String),
          link_text: Schema.optionalKey(Schema.String),
          link_url: Schema.optionalKey(Schema.String),
          weight: Schema.optionalKey(Schema.String),
          group_name: Schema.optionalKey(Schema.String),
          new_window: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          content_type_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          content_types__n: Schema.optionalKey(Schema.String),
          content_types__ic: Schema.optionalKey(Schema.String),
          content_types__nic: Schema.optionalKey(Schema.String),
          content_types__iew: Schema.optionalKey(Schema.String),
          content_types__niew: Schema.optionalKey(Schema.String),
          content_types__isw: Schema.optionalKey(Schema.String),
          content_types__nisw: Schema.optionalKey(Schema.String),
          content_types__ie: Schema.optionalKey(Schema.String),
          content_types__nie: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          link_text__n: Schema.optionalKey(Schema.String),
          link_text__ic: Schema.optionalKey(Schema.String),
          link_text__nic: Schema.optionalKey(Schema.String),
          link_text__iew: Schema.optionalKey(Schema.String),
          link_text__niew: Schema.optionalKey(Schema.String),
          link_text__isw: Schema.optionalKey(Schema.String),
          link_text__nisw: Schema.optionalKey(Schema.String),
          link_text__ie: Schema.optionalKey(Schema.String),
          link_text__nie: Schema.optionalKey(Schema.String),
          link_url__n: Schema.optionalKey(Schema.String),
          link_url__ic: Schema.optionalKey(Schema.String),
          link_url__nic: Schema.optionalKey(Schema.String),
          link_url__iew: Schema.optionalKey(Schema.String),
          link_url__niew: Schema.optionalKey(Schema.String),
          link_url__isw: Schema.optionalKey(Schema.String),
          link_url__nisw: Schema.optionalKey(Schema.String),
          link_url__ie: Schema.optionalKey(Schema.String),
          link_url__nie: Schema.optionalKey(Schema.String),
          weight__n: Schema.optionalKey(Schema.String),
          weight__lte: Schema.optionalKey(Schema.String),
          weight__lt: Schema.optionalKey(Schema.String),
          weight__gte: Schema.optionalKey(Schema.String),
          weight__gt: Schema.optionalKey(Schema.String),
          group_name__n: Schema.optionalKey(Schema.String),
          group_name__ic: Schema.optionalKey(Schema.String),
          group_name__nic: Schema.optionalKey(Schema.String),
          group_name__iew: Schema.optionalKey(Schema.String),
          group_name__niew: Schema.optionalKey(Schema.String),
          group_name__isw: Schema.optionalKey(Schema.String),
          group_name__nisw: Schema.optionalKey(Schema.String),
          group_name__ie: Schema.optionalKey(Schema.String),
          group_name__nie: Schema.optionalKey(Schema.String),
          group_name__empty: Schema.optionalKey(Schema.String),
          content_type_id__n: Schema.optionalKey(Schema.String),
          content_type_id__lte: Schema.optionalKey(Schema.String),
          content_type_id__lt: Schema.optionalKey(Schema.String),
          content_type_id__gte: Schema.optionalKey(Schema.String),
          content_type_id__gt: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(CustomLinkSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasCustomLinks: t.procedure
    .input(Schema.toStandardSchemaV1(CustomLinkSchema))
    .output(Schema.toStandardSchemaV1(CustomLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasCustomLinks: t.procedure
    .input(Schema.toStandardSchemaV1(CustomLinkSchema))
    .output(Schema.toStandardSchemaV1(CustomLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasCustomLinks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasCustomLinks: t.procedure
    .input(Schema.toStandardSchemaV1(CustomLinkSchema))
    .output(Schema.toStandardSchemaV1(CustomLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasCustomLinksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(CustomLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasCustomLinksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          button_class: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'The class of the first link in a group will be used for the dropdown button',
            }),
          ),
          content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          enabled: Schema.optionalKey(Schema.Boolean),
          group_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Links with the same group will appear as a dropdown menu' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Jinja2 template code for link text' }),
          link_url: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Jinja2 template code for link URL' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          new_window: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Force link to open in a new window' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          weight: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasCustomLinksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasCustomLinksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          button_class: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'The class of the first link in a group will be used for the dropdown button',
            }),
          ),
          content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          enabled: Schema.optionalKey(Schema.Boolean),
          group_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Links with the same group will appear as a dropdown menu' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          link_text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Jinja2 template code for link text' }),
          link_url: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Jinja2 template code for link URL' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          new_window: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Force link to open in a new window' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          weight: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasExportTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          content_types: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          content_type_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          content_types__n: Schema.optionalKey(Schema.String),
          content_types__ic: Schema.optionalKey(Schema.String),
          content_types__nic: Schema.optionalKey(Schema.String),
          content_types__iew: Schema.optionalKey(Schema.String),
          content_types__niew: Schema.optionalKey(Schema.String),
          content_types__isw: Schema.optionalKey(Schema.String),
          content_types__nisw: Schema.optionalKey(Schema.String),
          content_types__ie: Schema.optionalKey(Schema.String),
          content_types__nie: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          content_type_id__n: Schema.optionalKey(Schema.String),
          content_type_id__lte: Schema.optionalKey(Schema.String),
          content_type_id__lt: Schema.optionalKey(Schema.String),
          content_type_id__gte: Schema.optionalKey(Schema.String),
          content_type_id__gt: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ExportTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasExportTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(ExportTemplateSchema))
    .output(Schema.toStandardSchemaV1(ExportTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasExportTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(ExportTemplateSchema))
    .output(Schema.toStandardSchemaV1(ExportTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasExportTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasExportTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(ExportTemplateSchema))
    .output(Schema.toStandardSchemaV1(ExportTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasExportTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ExportTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasExportTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          as_attachment: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Download file as attachment' }),
          ),
          content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          file_extension: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 15, {
                expected: 'a string of at most 15 characters',
              }),
            ).annotate({ description: 'Extension to append to the rendered filename' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          mime_type: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Defaults to <code>text/plain</code>' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          template_code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          }),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasExportTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasExportTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          as_attachment: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Download file as attachment' }),
          ),
          content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          file_extension: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 15, {
                expected: 'a string of at most 15 characters',
              }),
            ).annotate({ description: 'Extension to append to the rendered filename' }),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          mime_type: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Defaults to <code>text/plain</code>' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          template_code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          }),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasImageAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          content_type_id: Schema.optionalKey(Schema.String),
          object_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          content_type: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          content_type_id__n: Schema.optionalKey(Schema.String),
          object_id__n: Schema.optionalKey(Schema.String),
          object_id__lte: Schema.optionalKey(Schema.String),
          object_id__lt: Schema.optionalKey(Schema.String),
          object_id__gte: Schema.optionalKey(Schema.String),
          object_id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          content_type__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ImageAttachmentSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasImageAttachments: t.procedure
    .input(Schema.toStandardSchemaV1(ImageAttachmentSchema))
    .output(Schema.toStandardSchemaV1(ImageAttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasImageAttachments: t.procedure
    .input(Schema.toStandardSchemaV1(ImageAttachmentSchema))
    .output(Schema.toStandardSchemaV1(ImageAttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasImageAttachments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasImageAttachments: t.procedure
    .input(Schema.toStandardSchemaV1(ImageAttachmentSchema))
    .output(Schema.toStandardSchemaV1(ImageAttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasImageAttachmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ImageAttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasImageAttachmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          content_type: Schema.String,
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          image: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          image_height: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(32767),
          ),
          image_width: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(32767),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          object_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
          parent: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageAttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasImageAttachmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasImageAttachmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          content_type: Schema.String,
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          image: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          image_height: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(32767),
          ),
          image_width: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(32767),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          object_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
          parent: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImageAttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasJobResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          interval: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          obj_type: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          created__before: Schema.optionalKey(Schema.String),
          created__after: Schema.optionalKey(Schema.String),
          scheduled: Schema.optionalKey(Schema.String),
          scheduled__before: Schema.optionalKey(Schema.String),
          scheduled__after: Schema.optionalKey(Schema.String),
          started: Schema.optionalKey(Schema.String),
          started__before: Schema.optionalKey(Schema.String),
          started__after: Schema.optionalKey(Schema.String),
          completed: Schema.optionalKey(Schema.String),
          completed__before: Schema.optionalKey(Schema.String),
          completed__after: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          interval__n: Schema.optionalKey(Schema.String),
          interval__lte: Schema.optionalKey(Schema.String),
          interval__lt: Schema.optionalKey(Schema.String),
          interval__gte: Schema.optionalKey(Schema.String),
          interval__gt: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          user__n: Schema.optionalKey(Schema.String),
          obj_type__n: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(JobResultSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasJobResultsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(JobResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasJournalEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          assigned_object_type_id: Schema.optionalKey(Schema.String),
          assigned_object_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          kind: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          assigned_object_type: Schema.optionalKey(Schema.String),
          created_by_id: Schema.optionalKey(Schema.String),
          created_by: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          assigned_object_type_id__n: Schema.optionalKey(Schema.String),
          assigned_object_id__n: Schema.optionalKey(Schema.String),
          assigned_object_id__lte: Schema.optionalKey(Schema.String),
          assigned_object_id__lt: Schema.optionalKey(Schema.String),
          assigned_object_id__gte: Schema.optionalKey(Schema.String),
          assigned_object_id__gt: Schema.optionalKey(Schema.String),
          kind__n: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          tag__n: Schema.optionalKey(Schema.String),
          assigned_object_type__n: Schema.optionalKey(Schema.String),
          created_by_id__n: Schema.optionalKey(Schema.String),
          created_by__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(JournalEntrySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasJournalEntries: t.procedure
    .input(Schema.toStandardSchemaV1(WritableJournalEntrySchema))
    .output(Schema.toStandardSchemaV1(JournalEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasJournalEntries: t.procedure
    .input(Schema.toStandardSchemaV1(WritableJournalEntrySchema))
    .output(Schema.toStandardSchemaV1(JournalEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasJournalEntries: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasJournalEntries: t.procedure
    .input(Schema.toStandardSchemaV1(WritableJournalEntrySchema))
    .output(Schema.toStandardSchemaV1(JournalEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasJournalEntriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(JournalEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasJournalEntriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          assigned_object: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          assigned_object_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
          assigned_object_type: Schema.String,
          comments: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          created_by: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          kind: Schema.optionalKey(Schema.Literals(['info', 'success', 'warning', 'danger'])),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JournalEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasJournalEntriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasJournalEntriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          assigned_object: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          assigned_object_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
          assigned_object_type: Schema.String,
          comments: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          created_by: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          kind: Schema.optionalKey(Schema.Literals(['info', 'success', 'warning', 'danger'])),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JournalEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasObjectChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          user_name: Schema.optionalKey(Schema.String),
          request_id: Schema.optionalKey(Schema.String),
          action: Schema.optionalKey(Schema.String),
          changed_object_type_id: Schema.optionalKey(Schema.String),
          changed_object_id: Schema.optionalKey(Schema.String),
          object_repr: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          time: Schema.optionalKey(Schema.String),
          changed_object_type: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          user__n: Schema.optionalKey(Schema.String),
          user_name__n: Schema.optionalKey(Schema.String),
          user_name__ic: Schema.optionalKey(Schema.String),
          user_name__nic: Schema.optionalKey(Schema.String),
          user_name__iew: Schema.optionalKey(Schema.String),
          user_name__niew: Schema.optionalKey(Schema.String),
          user_name__isw: Schema.optionalKey(Schema.String),
          user_name__nisw: Schema.optionalKey(Schema.String),
          user_name__ie: Schema.optionalKey(Schema.String),
          user_name__nie: Schema.optionalKey(Schema.String),
          user_name__empty: Schema.optionalKey(Schema.String),
          action__n: Schema.optionalKey(Schema.String),
          changed_object_type_id__n: Schema.optionalKey(Schema.String),
          changed_object_id__n: Schema.optionalKey(Schema.String),
          changed_object_id__lte: Schema.optionalKey(Schema.String),
          changed_object_id__lt: Schema.optionalKey(Schema.String),
          changed_object_id__gte: Schema.optionalKey(Schema.String),
          changed_object_id__gt: Schema.optionalKey(Schema.String),
          object_repr__n: Schema.optionalKey(Schema.String),
          object_repr__ic: Schema.optionalKey(Schema.String),
          object_repr__nic: Schema.optionalKey(Schema.String),
          object_repr__iew: Schema.optionalKey(Schema.String),
          object_repr__niew: Schema.optionalKey(Schema.String),
          object_repr__isw: Schema.optionalKey(Schema.String),
          object_repr__nisw: Schema.optionalKey(Schema.String),
          object_repr__ie: Schema.optionalKey(Schema.String),
          object_repr__nie: Schema.optionalKey(Schema.String),
          object_repr__empty: Schema.optionalKey(Schema.String),
          changed_object_type__n: Schema.optionalKey(Schema.String),
          user_id__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(ObjectChangeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasObjectChangesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ObjectChangeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasReports: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasReportsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasReportsIdRun: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasSavedFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          content_types: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.String),
          shared: Schema.optionalKey(Schema.String),
          weight: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          content_type_id: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          usable: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          content_types__n: Schema.optionalKey(Schema.String),
          content_types__ic: Schema.optionalKey(Schema.String),
          content_types__nic: Schema.optionalKey(Schema.String),
          content_types__iew: Schema.optionalKey(Schema.String),
          content_types__niew: Schema.optionalKey(Schema.String),
          content_types__isw: Schema.optionalKey(Schema.String),
          content_types__nisw: Schema.optionalKey(Schema.String),
          content_types__ie: Schema.optionalKey(Schema.String),
          content_types__nie: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          weight__n: Schema.optionalKey(Schema.String),
          weight__lte: Schema.optionalKey(Schema.String),
          weight__lt: Schema.optionalKey(Schema.String),
          weight__gte: Schema.optionalKey(Schema.String),
          weight__gt: Schema.optionalKey(Schema.String),
          content_type_id__n: Schema.optionalKey(Schema.String),
          content_type_id__lte: Schema.optionalKey(Schema.String),
          content_type_id__lt: Schema.optionalKey(Schema.String),
          content_type_id__gte: Schema.optionalKey(Schema.String),
          content_type_id__gt: Schema.optionalKey(Schema.String),
          user_id__n: Schema.optionalKey(Schema.String),
          user__n: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(SavedFilterSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasSavedFilters: t.procedure
    .input(Schema.toStandardSchemaV1(SavedFilterSchema))
    .output(Schema.toStandardSchemaV1(SavedFilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasSavedFilters: t.procedure
    .input(Schema.toStandardSchemaV1(SavedFilterSchema))
    .output(Schema.toStandardSchemaV1(SavedFilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasSavedFilters: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasSavedFilters: t.procedure
    .input(Schema.toStandardSchemaV1(SavedFilterSchema))
    .output(Schema.toStandardSchemaV1(SavedFilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasSavedFiltersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(SavedFilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasSavedFiltersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          enabled: Schema.optionalKey(Schema.Boolean),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          parameters: Schema.Struct({}),
          shared: Schema.optionalKey(Schema.Boolean),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          user: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          weight: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SavedFilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasSavedFiltersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasSavedFiltersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          enabled: Schema.optionalKey(Schema.Boolean),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          parameters: Schema.Struct({}),
          shared: Schema.optionalKey(Schema.Boolean),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          user: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          weight: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(32767),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SavedFilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasScripts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExtrasScriptsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          content_type: Schema.optionalKey(Schema.String),
          content_type_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          slug__n: Schema.optionalKey(Schema.String),
          slug__ic: Schema.optionalKey(Schema.String),
          slug__nic: Schema.optionalKey(Schema.String),
          slug__iew: Schema.optionalKey(Schema.String),
          slug__niew: Schema.optionalKey(Schema.String),
          slug__isw: Schema.optionalKey(Schema.String),
          slug__nisw: Schema.optionalKey(Schema.String),
          slug__ie: Schema.optionalKey(Schema.String),
          slug__nie: Schema.optionalKey(Schema.String),
          slug__empty: Schema.optionalKey(Schema.String),
          color__n: Schema.optionalKey(Schema.String),
          color__ic: Schema.optionalKey(Schema.String),
          color__nic: Schema.optionalKey(Schema.String),
          color__iew: Schema.optionalKey(Schema.String),
          color__niew: Schema.optionalKey(Schema.String),
          color__isw: Schema.optionalKey(Schema.String),
          color__nisw: Schema.optionalKey(Schema.String),
          color__ie: Schema.optionalKey(Schema.String),
          color__nie: Schema.optionalKey(Schema.String),
          color__empty: Schema.optionalKey(Schema.String),
          description__n: Schema.optionalKey(Schema.String),
          description__ic: Schema.optionalKey(Schema.String),
          description__nic: Schema.optionalKey(Schema.String),
          description__iew: Schema.optionalKey(Schema.String),
          description__niew: Schema.optionalKey(Schema.String),
          description__isw: Schema.optionalKey(Schema.String),
          description__nisw: Schema.optionalKey(Schema.String),
          description__ie: Schema.optionalKey(Schema.String),
          description__nie: Schema.optionalKey(Schema.String),
          description__empty: Schema.optionalKey(Schema.String),
          created__n: Schema.optionalKey(Schema.String),
          created__lte: Schema.optionalKey(Schema.String),
          created__lt: Schema.optionalKey(Schema.String),
          created__gte: Schema.optionalKey(Schema.String),
          created__gt: Schema.optionalKey(Schema.String),
          last_updated__n: Schema.optionalKey(Schema.String),
          last_updated__lte: Schema.optionalKey(Schema.String),
          last_updated__lt: Schema.optionalKey(Schema.String),
          last_updated__gte: Schema.optionalKey(Schema.String),
          last_updated__gt: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(TagSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasTags: t.procedure
    .input(Schema.toStandardSchemaV1(TagSchema))
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasTags: t.procedure
    .input(Schema.toStandardSchemaV1(TagSchema))
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasTags: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasTags: t.procedure
    .input(Schema.toStandardSchemaV1(TagSchema))
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasTagsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          slug: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tagged_items: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasTagsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-f]{6}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 6, {
                expected: 'a string of at most 6 characters',
              }),
            ),
          ),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          slug: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tagged_items: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type_create: Schema.optionalKey(Schema.String),
          type_update: Schema.optionalKey(Schema.String),
          type_delete: Schema.optionalKey(Schema.String),
          payload_url: Schema.optionalKey(Schema.String),
          enabled: Schema.optionalKey(Schema.String),
          http_method: Schema.optionalKey(Schema.String),
          http_content_type: Schema.optionalKey(Schema.String),
          secret: Schema.optionalKey(Schema.String),
          ssl_verification: Schema.optionalKey(Schema.String),
          ca_file_path: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          content_type_id: Schema.optionalKey(Schema.String),
          content_types: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          name__n: Schema.optionalKey(Schema.String),
          name__ic: Schema.optionalKey(Schema.String),
          name__nic: Schema.optionalKey(Schema.String),
          name__iew: Schema.optionalKey(Schema.String),
          name__niew: Schema.optionalKey(Schema.String),
          name__isw: Schema.optionalKey(Schema.String),
          name__nisw: Schema.optionalKey(Schema.String),
          name__ie: Schema.optionalKey(Schema.String),
          name__nie: Schema.optionalKey(Schema.String),
          name__empty: Schema.optionalKey(Schema.String),
          payload_url__n: Schema.optionalKey(Schema.String),
          payload_url__ic: Schema.optionalKey(Schema.String),
          payload_url__nic: Schema.optionalKey(Schema.String),
          payload_url__iew: Schema.optionalKey(Schema.String),
          payload_url__niew: Schema.optionalKey(Schema.String),
          payload_url__isw: Schema.optionalKey(Schema.String),
          payload_url__nisw: Schema.optionalKey(Schema.String),
          payload_url__ie: Schema.optionalKey(Schema.String),
          payload_url__nie: Schema.optionalKey(Schema.String),
          payload_url__empty: Schema.optionalKey(Schema.String),
          http_method__n: Schema.optionalKey(Schema.String),
          http_content_type__n: Schema.optionalKey(Schema.String),
          http_content_type__ic: Schema.optionalKey(Schema.String),
          http_content_type__nic: Schema.optionalKey(Schema.String),
          http_content_type__iew: Schema.optionalKey(Schema.String),
          http_content_type__niew: Schema.optionalKey(Schema.String),
          http_content_type__isw: Schema.optionalKey(Schema.String),
          http_content_type__nisw: Schema.optionalKey(Schema.String),
          http_content_type__ie: Schema.optionalKey(Schema.String),
          http_content_type__nie: Schema.optionalKey(Schema.String),
          http_content_type__empty: Schema.optionalKey(Schema.String),
          secret__n: Schema.optionalKey(Schema.String),
          secret__ic: Schema.optionalKey(Schema.String),
          secret__nic: Schema.optionalKey(Schema.String),
          secret__iew: Schema.optionalKey(Schema.String),
          secret__niew: Schema.optionalKey(Schema.String),
          secret__isw: Schema.optionalKey(Schema.String),
          secret__nisw: Schema.optionalKey(Schema.String),
          secret__ie: Schema.optionalKey(Schema.String),
          secret__nie: Schema.optionalKey(Schema.String),
          secret__empty: Schema.optionalKey(Schema.String),
          ca_file_path__n: Schema.optionalKey(Schema.String),
          ca_file_path__ic: Schema.optionalKey(Schema.String),
          ca_file_path__nic: Schema.optionalKey(Schema.String),
          ca_file_path__iew: Schema.optionalKey(Schema.String),
          ca_file_path__niew: Schema.optionalKey(Schema.String),
          ca_file_path__isw: Schema.optionalKey(Schema.String),
          ca_file_path__nisw: Schema.optionalKey(Schema.String),
          ca_file_path__ie: Schema.optionalKey(Schema.String),
          ca_file_path__nie: Schema.optionalKey(Schema.String),
          ca_file_path__empty: Schema.optionalKey(Schema.String),
          content_type_id__n: Schema.optionalKey(Schema.String),
          content_type_id__lte: Schema.optionalKey(Schema.String),
          content_type_id__lt: Schema.optionalKey(Schema.String),
          content_type_id__gte: Schema.optionalKey(Schema.String),
          content_type_id__gt: Schema.optionalKey(Schema.String),
          content_types__n: Schema.optionalKey(Schema.String),
          content_types__ic: Schema.optionalKey(Schema.String),
          content_types__nic: Schema.optionalKey(Schema.String),
          content_types__iew: Schema.optionalKey(Schema.String),
          content_types__niew: Schema.optionalKey(Schema.String),
          content_types__isw: Schema.optionalKey(Schema.String),
          content_types__nisw: Schema.optionalKey(Schema.String),
          content_types__ie: Schema.optionalKey(Schema.String),
          content_types__nie: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(Schema.isInt()),
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          results: Schema.Array(WebhookSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookSchema))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtrasWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookSchema))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasWebhooks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchExtrasWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(WebhookSchema))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtrasWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtrasWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          additional_headers: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
            }),
          ),
          body_template: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
            }),
          ),
          ca_file_path: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ).annotate({
              description:
                'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'A set of conditions which determine whether the webhook will be generated.',
            }),
          ),
          content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          enabled: Schema.optionalKey(Schema.Boolean),
          http_content_type: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
            }),
          ),
          http_method: Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 150, {
              expected: 'a string of at most 150 characters',
            }),
          ),
          payload_url: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ).annotate({
            description:
              'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
          }),
          secret: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
            }),
          ),
          ssl_verification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable SSL certificate verification. Disable with caution!',
            }),
          ),
          type_create: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Call this webhook when a matching object is created.',
            }),
          ),
          type_delete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Call this webhook when a matching object is deleted.',
            }),
          ),
          type_update: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Call this webhook when a matching object is updated.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtrasWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExtrasWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          additional_headers: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
            }),
          ),
          body_template: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
            }),
          ),
          ca_file_path: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ).annotate({
              description:
                'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'A set of conditions which determine whether the webhook will be generated.',
            }),
          ),
          content_types: Schema.Array(Schema.String).check(Schema.isUnique()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          enabled: Schema.optionalKey(Schema.Boolean),
          http_content_type: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
            }),
          ),
          http_method: Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
          ),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 150, {
              expected: 'a string of at most 150 characters',
            }),
          ),
          payload_url: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ).annotate({
            description:
              'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
          }),
          secret: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
            }),
          ),
          ssl_verification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable SSL certificate verification. Disable with caution!',
            }),
          ),
          type_create: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Call this webhook when a matching object is created.',
            }),
          ),
          type_delete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Call this webhook when a matching object is deleted.',
            }),
          ),
          type_update: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Call this webhook when a matching object is updated.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
