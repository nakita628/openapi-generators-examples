import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ASNSchema,
  AggregateSchema,
  AvailableIPSchema,
  AvailablePrefixSchema,
  AvailableVLANSchema,
  FHRPGroupAssignmentSchema,
  FHRPGroupSchema,
  IPAddressSchema,
  IPRangeSchema,
  L2VPNSchema,
  L2VPNTerminationSchema,
  NestedIPAddressSchema,
  NestedTagSchema,
  PrefixSchema,
  RIRSchema,
  RoleSchema,
  RouteTargetSchema,
  ServiceSchema,
  ServiceTemplateSchema,
  VLANGroupSchema,
  VLANSchema,
  VRFSchema,
  WritableASNSchema,
  WritableAggregateSchema,
  WritableFHRPGroupAssignmentSchema,
  WritableIPAddressSchema,
  WritableIPRangeSchema,
  WritableL2VPNSchema,
  WritableL2VPNTerminationSchema,
  WritablePrefixSchema,
  WritableRouteTargetSchema,
  WritableServiceSchema,
  WritableServiceTemplateSchema,
  WritableVLANSchema,
  WritableVRFSchema,
} from '../components'

const t = initTRPC.create()

export const ipamRouter = t.router({
  getIpamAggregates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          date_added: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          family: Schema.optionalKey(Schema.Number),
          prefix: Schema.optionalKey(Schema.String),
          rir_id: Schema.optionalKey(Schema.String),
          rir: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          date_added__n: Schema.optionalKey(Schema.String),
          date_added__lte: Schema.optionalKey(Schema.String),
          date_added__lt: Schema.optionalKey(Schema.String),
          date_added__gte: Schema.optionalKey(Schema.String),
          date_added__gt: Schema.optionalKey(Schema.String),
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
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          rir_id__n: Schema.optionalKey(Schema.String),
          rir__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(AggregateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamAggregates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableAggregateSchema))
    .output(Schema.toStandardSchemaV1(AggregateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamAggregates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableAggregateSchema))
    .output(Schema.toStandardSchemaV1(AggregateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamAggregates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamAggregates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableAggregateSchema))
    .output(Schema.toStandardSchemaV1(AggregateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamAggregatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(AggregateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamAggregatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          date_added: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          prefix: Schema.String,
          rir: Schema.Number.check(Schema.isInt()),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AggregateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamAggregatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamAggregatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          date_added: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          prefix: Schema.String,
          rir: Schema.Number.check(Schema.isInt()),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AggregateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamAsns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          asn: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          rir_id: Schema.optionalKey(Schema.String),
          rir: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          asn__n: Schema.optionalKey(Schema.String),
          asn__lte: Schema.optionalKey(Schema.String),
          asn__lt: Schema.optionalKey(Schema.String),
          asn__gte: Schema.optionalKey(Schema.String),
          asn__gt: Schema.optionalKey(Schema.String),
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
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          rir_id__n: Schema.optionalKey(Schema.String),
          rir__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(ASNSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamAsns: t.procedure
    .input(Schema.toStandardSchemaV1(WritableASNSchema))
    .output(Schema.toStandardSchemaV1(ASNSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamAsns: t.procedure
    .input(Schema.toStandardSchemaV1(WritableASNSchema))
    .output(Schema.toStandardSchemaV1(ASNSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamAsns: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamAsns: t.procedure
    .input(Schema.toStandardSchemaV1(WritableASNSchema))
    .output(Schema.toStandardSchemaV1(ASNSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamAsnsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ASNSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamAsnsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          asn: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4294967295),
          ).annotate({ description: '32-bit autonomous system number' }),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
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
          provider_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          rir: Schema.Number.check(Schema.isInt()),
          site_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ASNSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamAsnsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamAsnsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          asn: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4294967295),
          ).annotate({ description: '32-bit autonomous system number' }),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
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
          provider_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          rir: Schema.Number.check(Schema.isInt()),
          site_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ASNSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamFhrpGroupAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          interface_type: Schema.optionalKey(Schema.String),
          interface_id: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          virtual_machine: Schema.optionalKey(Schema.String),
          virtual_machine_id: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          group_id__n: Schema.optionalKey(Schema.String),
          interface_type__n: Schema.optionalKey(Schema.String),
          interface_id__n: Schema.optionalKey(Schema.String),
          interface_id__lte: Schema.optionalKey(Schema.String),
          interface_id__lt: Schema.optionalKey(Schema.String),
          interface_id__gte: Schema.optionalKey(Schema.String),
          interface_id__gt: Schema.optionalKey(Schema.String),
          priority__n: Schema.optionalKey(Schema.String),
          priority__lte: Schema.optionalKey(Schema.String),
          priority__lt: Schema.optionalKey(Schema.String),
          priority__gte: Schema.optionalKey(Schema.String),
          priority__gt: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(FHRPGroupAssignmentSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamFhrpGroupAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(WritableFHRPGroupAssignmentSchema))
    .output(Schema.toStandardSchemaV1(FHRPGroupAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamFhrpGroupAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(WritableFHRPGroupAssignmentSchema))
    .output(Schema.toStandardSchemaV1(FHRPGroupAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamFhrpGroupAssignments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamFhrpGroupAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(WritableFHRPGroupAssignmentSchema))
    .output(Schema.toStandardSchemaV1(FHRPGroupAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamFhrpGroupAssignmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(FHRPGroupAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamFhrpGroupAssignmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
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
          group: Schema.Number.check(Schema.isInt()),
          interface: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          interface_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
          interface_type: Schema.String,
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          priority: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(255),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FHRPGroupAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamFhrpGroupAssignmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamFhrpGroupAssignmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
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
          group: Schema.Number.check(Schema.isInt()),
          interface: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          interface_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
          interface_type: Schema.String,
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          priority: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(255),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FHRPGroupAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamFhrpGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          auth_key: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          auth_type: Schema.optionalKey(Schema.String),
          related_ip: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          group_id__n: Schema.optionalKey(Schema.String),
          group_id__lte: Schema.optionalKey(Schema.String),
          group_id__lt: Schema.optionalKey(Schema.String),
          group_id__gte: Schema.optionalKey(Schema.String),
          group_id__gt: Schema.optionalKey(Schema.String),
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
          auth_key__n: Schema.optionalKey(Schema.String),
          auth_key__ic: Schema.optionalKey(Schema.String),
          auth_key__nic: Schema.optionalKey(Schema.String),
          auth_key__iew: Schema.optionalKey(Schema.String),
          auth_key__niew: Schema.optionalKey(Schema.String),
          auth_key__isw: Schema.optionalKey(Schema.String),
          auth_key__nisw: Schema.optionalKey(Schema.String),
          auth_key__ie: Schema.optionalKey(Schema.String),
          auth_key__nie: Schema.optionalKey(Schema.String),
          auth_key__empty: Schema.optionalKey(Schema.String),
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
          tag__n: Schema.optionalKey(Schema.String),
          protocol__n: Schema.optionalKey(Schema.String),
          auth_type__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(FHRPGroupSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamFhrpGroups: t.procedure
    .input(Schema.toStandardSchemaV1(FHRPGroupSchema))
    .output(Schema.toStandardSchemaV1(FHRPGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamFhrpGroups: t.procedure
    .input(Schema.toStandardSchemaV1(FHRPGroupSchema))
    .output(Schema.toStandardSchemaV1(FHRPGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamFhrpGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamFhrpGroups: t.procedure
    .input(Schema.toStandardSchemaV1(FHRPGroupSchema))
    .output(Schema.toStandardSchemaV1(FHRPGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamFhrpGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(FHRPGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamFhrpGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          auth_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          auth_type: Schema.optionalKey(Schema.Literals(['plaintext', 'md5'])),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          group_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(32767),
          ),
          ip_addresses: Schema.optionalKey(
            Schema.Array(NestedIPAddressSchema).annotate({ readOnly: true }),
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
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          protocol: Schema.Literals([
            'vrrp2',
            'vrrp3',
            'carp',
            'clusterxl',
            'hsrp',
            'glbp',
            'other',
          ]),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FHRPGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamFhrpGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamFhrpGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          auth_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          auth_type: Schema.optionalKey(Schema.Literals(['plaintext', 'md5'])),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          group_id: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(32767),
          ),
          ip_addresses: Schema.optionalKey(
            Schema.Array(NestedIPAddressSchema).annotate({ readOnly: true }),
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
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          protocol: Schema.Literals([
            'vrrp2',
            'vrrp3',
            'carp',
            'clusterxl',
            'hsrp',
            'glbp',
            'other',
          ]),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FHRPGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamIpAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          dns_name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          family: Schema.optionalKey(Schema.Number),
          parent: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(Schema.String),
          mask_length: Schema.optionalKey(Schema.Number),
          vrf_id: Schema.optionalKey(Schema.String),
          vrf: Schema.optionalKey(Schema.String),
          present_in_vrf_id: Schema.optionalKey(Schema.String),
          present_in_vrf: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          virtual_machine: Schema.optionalKey(Schema.String),
          virtual_machine_id: Schema.optionalKey(Schema.String),
          interface: Schema.optionalKey(Schema.String),
          interface_id: Schema.optionalKey(Schema.String),
          vminterface: Schema.optionalKey(Schema.String),
          vminterface_id: Schema.optionalKey(Schema.String),
          fhrpgroup_id: Schema.optionalKey(Schema.String),
          assigned_to_interface: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          dns_name__n: Schema.optionalKey(Schema.String),
          dns_name__ic: Schema.optionalKey(Schema.String),
          dns_name__nic: Schema.optionalKey(Schema.String),
          dns_name__iew: Schema.optionalKey(Schema.String),
          dns_name__niew: Schema.optionalKey(Schema.String),
          dns_name__isw: Schema.optionalKey(Schema.String),
          dns_name__nisw: Schema.optionalKey(Schema.String),
          dns_name__ie: Schema.optionalKey(Schema.String),
          dns_name__nie: Schema.optionalKey(Schema.String),
          dns_name__empty: Schema.optionalKey(Schema.String),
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
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          vrf_id__n: Schema.optionalKey(Schema.String),
          vrf__n: Schema.optionalKey(Schema.String),
          interface__n: Schema.optionalKey(Schema.String),
          interface_id__n: Schema.optionalKey(Schema.String),
          vminterface__n: Schema.optionalKey(Schema.String),
          vminterface_id__n: Schema.optionalKey(Schema.String),
          fhrpgroup_id__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(IPAddressSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamIpAddresses: t.procedure
    .input(Schema.toStandardSchemaV1(WritableIPAddressSchema))
    .output(Schema.toStandardSchemaV1(IPAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamIpAddresses: t.procedure
    .input(Schema.toStandardSchemaV1(WritableIPAddressSchema))
    .output(Schema.toStandardSchemaV1(IPAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamIpAddresses: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamIpAddresses: t.procedure
    .input(Schema.toStandardSchemaV1(WritableIPAddressSchema))
    .output(Schema.toStandardSchemaV1(IPAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamIpAddressesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(IPAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamIpAddressesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
          assigned_object: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          assigned_object_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
            ),
          ),
          assigned_object_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          dns_name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Hostname or FQDN (not case-sensitive)' }),
          ),
          family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          nat_inside: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The IP for which this address is the "outside" IP',
            }),
          ),
          nat_outside: Schema.optionalKey(
            Schema.Array(NestedIPAddressSchema).annotate({ readOnly: true }),
          ),
          role: Schema.optionalKey(
            Schema.Literals([
              'loopback',
              'secondary',
              'anycast',
              'vip',
              'vrrp',
              'hsrp',
              'glbp',
              'carp',
            ]).annotate({ description: 'The functional role of this IP' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'reserved', 'deprecated', 'dhcp', 'slaac']).annotate({
              description: 'The operational status of this IP',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamIpAddressesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamIpAddressesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
          assigned_object: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          assigned_object_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
            ),
          ),
          assigned_object_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          dns_name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Hostname or FQDN (not case-sensitive)' }),
          ),
          family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          nat_inside: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The IP for which this address is the "outside" IP',
            }),
          ),
          nat_outside: Schema.optionalKey(
            Schema.Array(NestedIPAddressSchema).annotate({ readOnly: true }),
          ),
          role: Schema.optionalKey(
            Schema.Literals([
              'loopback',
              'secondary',
              'anycast',
              'vip',
              'vrrp',
              'hsrp',
              'glbp',
              'carp',
            ]).annotate({ description: 'The functional role of this IP' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'reserved', 'deprecated', 'dhcp', 'slaac']).annotate({
              description: 'The operational status of this IP',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamIpRanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          family: Schema.optionalKey(Schema.Number),
          start_address: Schema.optionalKey(Schema.String),
          end_address: Schema.optionalKey(Schema.String),
          contains: Schema.optionalKey(Schema.String),
          vrf_id: Schema.optionalKey(Schema.String),
          vrf: Schema.optionalKey(Schema.String),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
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
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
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
          tag__n: Schema.optionalKey(Schema.String),
          vrf_id__n: Schema.optionalKey(Schema.String),
          vrf__n: Schema.optionalKey(Schema.String),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(IPRangeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamIpRanges: t.procedure
    .input(Schema.toStandardSchemaV1(WritableIPRangeSchema))
    .output(Schema.toStandardSchemaV1(IPRangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamIpRanges: t.procedure
    .input(Schema.toStandardSchemaV1(WritableIPRangeSchema))
    .output(Schema.toStandardSchemaV1(IPRangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamIpRanges: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamIpRanges: t.procedure
    .input(Schema.toStandardSchemaV1(WritableIPRangeSchema))
    .output(Schema.toStandardSchemaV1(IPRangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamIpRangesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(IPRangeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamIpRangesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          children: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          end_address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
          family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          role: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The primary function of this range',
            }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          start_address: Schema.String.annotate({
            description: 'IPv4 or IPv6 address (with mask)',
          }),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'reserved', 'deprecated']).annotate({
              description: 'Operational status of this range',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPRangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamIpRangesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamIpRangesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          children: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          end_address: Schema.String.annotate({ description: 'IPv4 or IPv6 address (with mask)' }),
          family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          role: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The primary function of this range',
            }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          start_address: Schema.String.annotate({
            description: 'IPv4 or IPv6 address (with mask)',
          }),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'reserved', 'deprecated']).annotate({
              description: 'Operational status of this range',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPRangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamIpRangesIdAvailableIps: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AvailableIPSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamIpRangesIdAvailableIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          family: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IPAddressSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamL2vpnTerminations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          assigned_object_type_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          l2vpn_id: Schema.optionalKey(Schema.String),
          l2vpn: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          virtual_machine: Schema.optionalKey(Schema.String),
          virtual_machine_id: Schema.optionalKey(Schema.String),
          interface: Schema.optionalKey(Schema.String),
          interface_id: Schema.optionalKey(Schema.String),
          vminterface: Schema.optionalKey(Schema.String),
          vminterface_id: Schema.optionalKey(Schema.String),
          vlan: Schema.optionalKey(Schema.String),
          vlan_vid: Schema.optionalKey(Schema.Number),
          vlan_id: Schema.optionalKey(Schema.String),
          assigned_object_type: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          assigned_object_type_id__n: Schema.optionalKey(Schema.String),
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
          tag__n: Schema.optionalKey(Schema.String),
          l2vpn_id__n: Schema.optionalKey(Schema.String),
          l2vpn__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          virtual_machine__n: Schema.optionalKey(Schema.String),
          virtual_machine_id__n: Schema.optionalKey(Schema.String),
          interface__n: Schema.optionalKey(Schema.String),
          interface_id__n: Schema.optionalKey(Schema.String),
          vminterface__n: Schema.optionalKey(Schema.String),
          vminterface_id__n: Schema.optionalKey(Schema.String),
          vlan__n: Schema.optionalKey(Schema.String),
          vlan_vid__n: Schema.optionalKey(Schema.Number),
          vlan_vid__lte: Schema.optionalKey(Schema.Number),
          vlan_vid__lt: Schema.optionalKey(Schema.Number),
          vlan_vid__gte: Schema.optionalKey(Schema.Number),
          vlan_vid__gt: Schema.optionalKey(Schema.Number),
          vlan_id__n: Schema.optionalKey(Schema.String),
          assigned_object_type__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(L2VPNTerminationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamL2vpnTerminations: t.procedure
    .input(Schema.toStandardSchemaV1(WritableL2VPNTerminationSchema))
    .output(Schema.toStandardSchemaV1(L2VPNTerminationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamL2vpnTerminations: t.procedure
    .input(Schema.toStandardSchemaV1(WritableL2VPNTerminationSchema))
    .output(Schema.toStandardSchemaV1(L2VPNTerminationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamL2vpnTerminations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamL2vpnTerminations: t.procedure
    .input(Schema.toStandardSchemaV1(WritableL2VPNTerminationSchema))
    .output(Schema.toStandardSchemaV1(L2VPNTerminationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamL2vpnTerminationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(L2VPNTerminationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamL2vpnTerminationsId: t.procedure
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
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          l2vpn: Schema.Number.check(Schema.isInt()),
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
    .output(Schema.toStandardSchemaV1(L2VPNTerminationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamL2vpnTerminationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamL2vpnTerminationsId: t.procedure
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
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          l2vpn: Schema.Number.check(Schema.isInt()),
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
    .output(Schema.toStandardSchemaV1(L2VPNTerminationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamL2vpns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          identifier: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          import_target_id: Schema.optionalKey(Schema.String),
          import_target: Schema.optionalKey(Schema.String),
          export_target_id: Schema.optionalKey(Schema.String),
          export_target: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          identifier__n: Schema.optionalKey(Schema.String),
          identifier__lte: Schema.optionalKey(Schema.String),
          identifier__lt: Schema.optionalKey(Schema.String),
          identifier__gte: Schema.optionalKey(Schema.String),
          identifier__gt: Schema.optionalKey(Schema.String),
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
          type__n: Schema.optionalKey(Schema.String),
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
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          import_target_id__n: Schema.optionalKey(Schema.String),
          import_target__n: Schema.optionalKey(Schema.String),
          export_target_id__n: Schema.optionalKey(Schema.String),
          export_target__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(L2VPNSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamL2vpns: t.procedure
    .input(Schema.toStandardSchemaV1(WritableL2VPNSchema))
    .output(Schema.toStandardSchemaV1(L2VPNSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamL2vpns: t.procedure
    .input(Schema.toStandardSchemaV1(WritableL2VPNSchema))
    .output(Schema.toStandardSchemaV1(L2VPNSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamL2vpns: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamL2vpns: t.procedure
    .input(Schema.toStandardSchemaV1(WritableL2VPNSchema))
    .output(Schema.toStandardSchemaV1(L2VPNSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamL2vpnsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(L2VPNSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamL2vpnsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          export_targets: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          identifier: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-9223372036854776000),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
            ),
          ),
          import_targets: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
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
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          type: Schema.Literals([
            'vpws',
            'vpls',
            'vxlan',
            'vxlan-evpn',
            'mpls-evpn',
            'pbb-evpn',
            'epl',
            'evpl',
            'ep-lan',
            'evp-lan',
            'ep-tree',
            'evp-tree',
          ]),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(L2VPNSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamL2vpnsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamL2vpnsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          export_targets: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          identifier: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-9223372036854776000),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
            ),
          ),
          import_targets: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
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
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          type: Schema.Literals([
            'vpws',
            'vpls',
            'vxlan',
            'vxlan-evpn',
            'mpls-evpn',
            'pbb-evpn',
            'epl',
            'evpl',
            'ep-lan',
            'evp-lan',
            'ep-tree',
            'evp-tree',
          ]),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(L2VPNSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          is_pool: Schema.optionalKey(Schema.String),
          mark_utilized: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          family: Schema.optionalKey(Schema.Number),
          prefix: Schema.optionalKey(Schema.String),
          within: Schema.optionalKey(Schema.String),
          within_include: Schema.optionalKey(Schema.String),
          contains: Schema.optionalKey(Schema.String),
          depth: Schema.optionalKey(Schema.String),
          children: Schema.optionalKey(Schema.String),
          mask_length: Schema.optionalKey(Schema.String),
          mask_length__gte: Schema.optionalKey(Schema.Number),
          mask_length__lte: Schema.optionalKey(Schema.Number),
          vrf_id: Schema.optionalKey(Schema.String),
          vrf: Schema.optionalKey(Schema.String),
          present_in_vrf_id: Schema.optionalKey(Schema.String),
          present_in_vrf: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          vlan_id: Schema.optionalKey(Schema.String),
          vlan_vid: Schema.optionalKey(Schema.Number),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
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
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          depth__n: Schema.optionalKey(Schema.String),
          depth__lte: Schema.optionalKey(Schema.String),
          depth__lt: Schema.optionalKey(Schema.String),
          depth__gte: Schema.optionalKey(Schema.String),
          depth__gt: Schema.optionalKey(Schema.String),
          children__n: Schema.optionalKey(Schema.String),
          children__lte: Schema.optionalKey(Schema.String),
          children__lt: Schema.optionalKey(Schema.String),
          children__gte: Schema.optionalKey(Schema.String),
          children__gt: Schema.optionalKey(Schema.String),
          vrf_id__n: Schema.optionalKey(Schema.String),
          vrf__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          vlan_id__n: Schema.optionalKey(Schema.String),
          vlan_vid__n: Schema.optionalKey(Schema.Number),
          vlan_vid__lte: Schema.optionalKey(Schema.Number),
          vlan_vid__lt: Schema.optionalKey(Schema.Number),
          vlan_vid__gte: Schema.optionalKey(Schema.Number),
          vlan_vid__gt: Schema.optionalKey(Schema.Number),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(PrefixSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamPrefixes: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePrefixSchema))
    .output(Schema.toStandardSchemaV1(PrefixSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamPrefixes: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePrefixSchema))
    .output(Schema.toStandardSchemaV1(PrefixSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamPrefixes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamPrefixes: t.procedure
    .input(Schema.toStandardSchemaV1(WritablePrefixSchema))
    .output(Schema.toStandardSchemaV1(PrefixSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PrefixSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamPrefixesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          children: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          is_pool: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'All IP addresses within this prefix are considered usable',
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
          mark_utilized: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as 100% utilized' }),
          ),
          prefix: Schema.String.annotate({ description: 'IPv4 or IPv6 network with mask' }),
          role: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The primary function of this prefix',
            }),
          ),
          site: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(
            Schema.Literals(['container', 'active', 'reserved', 'deprecated']).annotate({
              description: 'Operational status of this prefix',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vlan: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrefixSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamPrefixesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamPrefixesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          children: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          family: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          is_pool: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'All IP addresses within this prefix are considered usable',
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
          mark_utilized: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Treat as 100% utilized' }),
          ),
          prefix: Schema.String.annotate({ description: 'IPv4 or IPv6 network with mask' }),
          role: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'The primary function of this prefix',
            }),
          ),
          site: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(
            Schema.Literals(['container', 'active', 'reserved', 'deprecated']).annotate({
              description: 'Operational status of this prefix',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vlan: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          vrf: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrefixSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixesIdAvailableIps: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AvailableIPSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamPrefixesIdAvailableIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ readOnly: true }),
          ),
          family: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IPAddressSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixesIdAvailablePrefixes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AvailablePrefixSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamPrefixesIdAvailablePrefixes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          prefix_length: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PrefixSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRirs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          is_private: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(RIRSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRirs: t.procedure
    .input(Schema.toStandardSchemaV1(RIRSchema))
    .output(Schema.toStandardSchemaV1(RIRSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamRirs: t.procedure
    .input(Schema.toStandardSchemaV1(RIRSchema))
    .output(Schema.toStandardSchemaV1(RIRSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRirs: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamRirs: t.procedure
    .input(Schema.toStandardSchemaV1(RIRSchema))
    .output(Schema.toStandardSchemaV1(RIRSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRirsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RIRSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRirsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          aggregate_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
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
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          is_private: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'IP space managed by this RIR is considered private',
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
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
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
    .output(Schema.toStandardSchemaV1(RIRSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRirsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamRirsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          aggregate_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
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
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          is_private: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'IP space managed by this RIR is considered private',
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
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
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
    .output(Schema.toStandardSchemaV1(RIRSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(RoleSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRoles: t.procedure
    .input(Schema.toStandardSchemaV1(RoleSchema))
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamRoles: t.procedure
    .input(Schema.toStandardSchemaV1(RoleSchema))
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRoles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamRoles: t.procedure
    .input(Schema.toStandardSchemaV1(RoleSchema))
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRolesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRolesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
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
          prefix_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vlan_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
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
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRolesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamRolesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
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
          prefix_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vlan_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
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
    .output(Schema.toStandardSchemaV1(RoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRouteTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          importing_vrf_id: Schema.optionalKey(Schema.String),
          importing_vrf: Schema.optionalKey(Schema.String),
          exporting_vrf_id: Schema.optionalKey(Schema.String),
          exporting_vrf: Schema.optionalKey(Schema.String),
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
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          importing_vrf_id__n: Schema.optionalKey(Schema.String),
          importing_vrf__n: Schema.optionalKey(Schema.String),
          exporting_vrf_id__n: Schema.optionalKey(Schema.String),
          exporting_vrf__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(RouteTargetSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRouteTargets: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRouteTargetSchema))
    .output(Schema.toStandardSchemaV1(RouteTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamRouteTargets: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRouteTargetSchema))
    .output(Schema.toStandardSchemaV1(RouteTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRouteTargets: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamRouteTargets: t.procedure
    .input(Schema.toStandardSchemaV1(WritableRouteTargetSchema))
    .output(Schema.toStandardSchemaV1(RouteTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRouteTargetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(RouteTargetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRouteTargetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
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
            Schema.makeFilter((input) => [...input].length <= 21, {
              expected: 'a string of at most 21 characters',
            }),
          ).annotate({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RouteTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRouteTargetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamRouteTargetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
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
            Schema.makeFilter((input) => [...input].length <= 21, {
              expected: 'a string of at most 21 characters',
            }),
          ).annotate({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RouteTargetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamServiceTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(Schema.Number),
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
          protocol__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(ServiceTemplateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamServiceTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableServiceTemplateSchema))
    .output(Schema.toStandardSchemaV1(ServiceTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamServiceTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableServiceTemplateSchema))
    .output(Schema.toStandardSchemaV1(ServiceTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamServiceTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamServiceTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(WritableServiceTemplateSchema))
    .output(Schema.toStandardSchemaV1(ServiceTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamServiceTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ServiceTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamServiceTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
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
          ports: Schema.Array(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(65535),
            ),
          ),
          protocol: Schema.Literals(['tcp', 'udp', 'sctp']),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamServiceTemplatesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamServiceTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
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
          ports: Schema.Array(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(65535),
            ),
          ),
          protocol: Schema.Literals(['tcp', 'udp', 'sctp']),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          protocol: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          device_id: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          virtual_machine_id: Schema.optionalKey(Schema.String),
          virtual_machine: Schema.optionalKey(Schema.String),
          ipaddress_id: Schema.optionalKey(Schema.String),
          ipaddress: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(Schema.Number),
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
          protocol__n: Schema.optionalKey(Schema.String),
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
          tag__n: Schema.optionalKey(Schema.String),
          device_id__n: Schema.optionalKey(Schema.String),
          device__n: Schema.optionalKey(Schema.String),
          virtual_machine_id__n: Schema.optionalKey(Schema.String),
          virtual_machine__n: Schema.optionalKey(Schema.String),
          ipaddress_id__n: Schema.optionalKey(Schema.String),
          ipaddress__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(ServiceSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamServices: t.procedure
    .input(Schema.toStandardSchemaV1(WritableServiceSchema))
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamServices: t.procedure
    .input(Schema.toStandardSchemaV1(WritableServiceSchema))
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamServices: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamServices: t.procedure
    .input(Schema.toStandardSchemaV1(WritableServiceSchema))
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamServicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          ipaddresses: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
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
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          ports: Schema.Array(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(65535),
            ),
          ),
          protocol: Schema.Literals(['tcp', 'udp', 'sctp']),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          virtual_machine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamServicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamServicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          device: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          ipaddresses: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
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
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          ports: Schema.Array(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(65535),
            ),
          ),
          protocol: Schema.Literals(['tcp', 'udp', 'sctp']),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          virtual_machine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlanGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          min_vid: Schema.optionalKey(Schema.String),
          max_vid: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          scope_id: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          scope_type: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.Number),
          sitegroup: Schema.optionalKey(Schema.Number),
          site: Schema.optionalKey(Schema.Number),
          location: Schema.optionalKey(Schema.Number),
          rack: Schema.optionalKey(Schema.Number),
          clustergroup: Schema.optionalKey(Schema.Number),
          cluster: Schema.optionalKey(Schema.Number),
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
          min_vid__n: Schema.optionalKey(Schema.String),
          min_vid__lte: Schema.optionalKey(Schema.String),
          min_vid__lt: Schema.optionalKey(Schema.String),
          min_vid__gte: Schema.optionalKey(Schema.String),
          min_vid__gt: Schema.optionalKey(Schema.String),
          max_vid__n: Schema.optionalKey(Schema.String),
          max_vid__lte: Schema.optionalKey(Schema.String),
          max_vid__lt: Schema.optionalKey(Schema.String),
          max_vid__gte: Schema.optionalKey(Schema.String),
          max_vid__gt: Schema.optionalKey(Schema.String),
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
          scope_id__n: Schema.optionalKey(Schema.String),
          scope_id__lte: Schema.optionalKey(Schema.String),
          scope_id__lt: Schema.optionalKey(Schema.String),
          scope_id__gte: Schema.optionalKey(Schema.String),
          scope_id__gt: Schema.optionalKey(Schema.String),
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
          tag__n: Schema.optionalKey(Schema.String),
          scope_type__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(VLANGroupSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVlanGroups: t.procedure
    .input(Schema.toStandardSchemaV1(VLANGroupSchema))
    .output(Schema.toStandardSchemaV1(VLANGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamVlanGroups: t.procedure
    .input(Schema.toStandardSchemaV1(VLANGroupSchema))
    .output(Schema.toStandardSchemaV1(VLANGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVlanGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamVlanGroups: t.procedure
    .input(Schema.toStandardSchemaV1(VLANGroupSchema))
    .output(Schema.toStandardSchemaV1(VLANGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlanGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(VLANGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVlanGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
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
          max_vid: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(4094),
            ).annotate({ description: 'Highest permissible ID of a child VLAN' }),
          ),
          min_vid: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(4094),
            ).annotate({ description: 'Lowest permissible ID of a child VLAN' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          scope: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          scope_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          scope_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vlan_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VLANGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVlanGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamVlanGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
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
          max_vid: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(4094),
            ).annotate({ description: 'Highest permissible ID of a child VLAN' }),
          ),
          min_vid: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(4094),
            ).annotate({ description: 'Lowest permissible ID of a child VLAN' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          scope: Schema.optionalKey(Schema.Struct({}).annotate({ readOnly: true })),
          scope_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          scope_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          slug: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vlan_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VLANGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlanGroupsIdAvailableVlans: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AvailableVLANSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamVlanGroupsIdAvailableVlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          role: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          site: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(Schema.Literals(['active', 'reserved', 'deprecated'])),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VLANSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          vid: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          region_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          site_group_id: Schema.optionalKey(Schema.String),
          site_group: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          site: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          role_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          available_on_device: Schema.optionalKey(Schema.String),
          available_on_virtualmachine: Schema.optionalKey(Schema.String),
          l2vpn_id: Schema.optionalKey(Schema.String),
          l2vpn: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          vid__n: Schema.optionalKey(Schema.String),
          vid__lte: Schema.optionalKey(Schema.String),
          vid__lt: Schema.optionalKey(Schema.String),
          vid__gte: Schema.optionalKey(Schema.String),
          vid__gt: Schema.optionalKey(Schema.String),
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
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          region_id__n: Schema.optionalKey(Schema.String),
          region__n: Schema.optionalKey(Schema.String),
          site_group_id__n: Schema.optionalKey(Schema.String),
          site_group__n: Schema.optionalKey(Schema.String),
          site_id__n: Schema.optionalKey(Schema.String),
          site__n: Schema.optionalKey(Schema.String),
          group_id__n: Schema.optionalKey(Schema.String),
          group__n: Schema.optionalKey(Schema.String),
          role_id__n: Schema.optionalKey(Schema.String),
          role__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          l2vpn_id__n: Schema.optionalKey(Schema.String),
          l2vpn__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(VLANSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVlans: t.procedure
    .input(Schema.toStandardSchemaV1(WritableVLANSchema))
    .output(Schema.toStandardSchemaV1(VLANSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamVlans: t.procedure
    .input(Schema.toStandardSchemaV1(WritableVLANSchema))
    .output(Schema.toStandardSchemaV1(VLANSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVlans: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamVlans: t.procedure
    .input(Schema.toStandardSchemaV1(WritableVLANSchema))
    .output(Schema.toStandardSchemaV1(VLANSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlansId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(VLANSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVlansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          l2vpn_termination: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          prefix_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          role: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          site: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(Schema.Literals(['active', 'reserved', 'deprecated'])),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vid: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4094),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VLANSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVlansId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamVlansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          l2vpn_termination: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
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
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          prefix_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          role: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          site: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(Schema.Literals(['active', 'reserved', 'deprecated'])),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vid: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4094),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VLANSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVrfs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          rd: Schema.optionalKey(Schema.String),
          enforce_unique: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          import_target_id: Schema.optionalKey(Schema.String),
          import_target: Schema.optionalKey(Schema.String),
          export_target_id: Schema.optionalKey(Schema.String),
          export_target: Schema.optionalKey(Schema.String),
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
          rd__n: Schema.optionalKey(Schema.String),
          rd__ic: Schema.optionalKey(Schema.String),
          rd__nic: Schema.optionalKey(Schema.String),
          rd__iew: Schema.optionalKey(Schema.String),
          rd__niew: Schema.optionalKey(Schema.String),
          rd__isw: Schema.optionalKey(Schema.String),
          rd__nisw: Schema.optionalKey(Schema.String),
          rd__ie: Schema.optionalKey(Schema.String),
          rd__nie: Schema.optionalKey(Schema.String),
          rd__empty: Schema.optionalKey(Schema.String),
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
          tag__n: Schema.optionalKey(Schema.String),
          tenant_group_id__n: Schema.optionalKey(Schema.String),
          tenant_group__n: Schema.optionalKey(Schema.String),
          tenant_id__n: Schema.optionalKey(Schema.String),
          tenant__n: Schema.optionalKey(Schema.String),
          import_target_id__n: Schema.optionalKey(Schema.String),
          import_target__n: Schema.optionalKey(Schema.String),
          export_target_id__n: Schema.optionalKey(Schema.String),
          export_target__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(VRFSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVrfs: t.procedure
    .input(Schema.toStandardSchemaV1(WritableVRFSchema))
    .output(Schema.toStandardSchemaV1(VRFSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamVrfs: t.procedure
    .input(Schema.toStandardSchemaV1(WritableVRFSchema))
    .output(Schema.toStandardSchemaV1(VRFSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVrfs: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamVrfs: t.procedure
    .input(Schema.toStandardSchemaV1(WritableVRFSchema))
    .output(Schema.toStandardSchemaV1(VRFSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVrfsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(VRFSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVrfsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          enforce_unique: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Prevent duplicate prefixes/IP addresses within this VRF',
            }),
          ),
          export_targets: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          import_targets: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          ipaddress_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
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
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          prefix_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          rd: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 21, {
                  expected: 'a string of at most 21 characters',
                }),
              ),
            ).annotate({ description: 'Unique route distinguisher (as defined in RFC 4364)' }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VRFSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVrfsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamVrfsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          comments: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          custom_fields: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          display: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          enforce_unique: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Prevent duplicate prefixes/IP addresses within this VRF',
            }),
          ),
          export_targets: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          import_targets: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).check(Schema.isUnique()),
          ),
          ipaddress_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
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
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          prefix_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
          rd: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 21, {
                  expected: 'a string of at most 21 characters',
                }),
              ),
            ).annotate({ description: 'Unique route distinguisher (as defined in RFC 4364)' }),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VRFSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
