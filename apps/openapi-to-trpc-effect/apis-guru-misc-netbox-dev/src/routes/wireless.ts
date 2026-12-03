import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  NestedTagSchema,
  WirelessLANGroupSchema,
  WirelessLANSchema,
  WirelessLinkSchema,
  WritableWirelessLANGroupSchema,
  WritableWirelessLANSchema,
  WritableWirelessLinkSchema,
} from '../components'

const t = initTRPC.create()

export const wirelessRouter = t.router({
  getWirelessWirelessLanGroups: t.procedure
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
          parent_id: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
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
          parent_id__n: Schema.optionalKey(Schema.String),
          parent__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(WirelessLANGroupSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLanGroups: t.procedure
    .input(Schema.toStandardSchemaV1(WritableWirelessLANGroupSchema))
    .output(Schema.toStandardSchemaV1(WirelessLANGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessWirelessLanGroups: t.procedure
    .input(Schema.toStandardSchemaV1(WritableWirelessLANGroupSchema))
    .output(Schema.toStandardSchemaV1(WirelessLANGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLanGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLanGroups: t.procedure
    .input(Schema.toStandardSchemaV1(WritableWirelessLANGroupSchema))
    .output(Schema.toStandardSchemaV1(WirelessLANGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLanGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(WirelessLANGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLanGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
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
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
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
          wirelesslan_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WirelessLANGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLanGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWirelessWirelessLanGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          _depth: Schema.optionalKey(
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
          parent: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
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
          wirelesslan_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WirelessLANGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          ssid: Schema.optionalKey(Schema.String),
          auth_psk: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          group: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          vlan_id: Schema.optionalKey(Schema.String),
          auth_type: Schema.optionalKey(Schema.String),
          auth_cipher: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          ssid__n: Schema.optionalKey(Schema.String),
          ssid__ic: Schema.optionalKey(Schema.String),
          ssid__nic: Schema.optionalKey(Schema.String),
          ssid__iew: Schema.optionalKey(Schema.String),
          ssid__niew: Schema.optionalKey(Schema.String),
          ssid__isw: Schema.optionalKey(Schema.String),
          ssid__nisw: Schema.optionalKey(Schema.String),
          ssid__ie: Schema.optionalKey(Schema.String),
          ssid__nie: Schema.optionalKey(Schema.String),
          ssid__empty: Schema.optionalKey(Schema.String),
          auth_psk__n: Schema.optionalKey(Schema.String),
          auth_psk__ic: Schema.optionalKey(Schema.String),
          auth_psk__nic: Schema.optionalKey(Schema.String),
          auth_psk__iew: Schema.optionalKey(Schema.String),
          auth_psk__niew: Schema.optionalKey(Schema.String),
          auth_psk__isw: Schema.optionalKey(Schema.String),
          auth_psk__nisw: Schema.optionalKey(Schema.String),
          auth_psk__ie: Schema.optionalKey(Schema.String),
          auth_psk__nie: Schema.optionalKey(Schema.String),
          auth_psk__empty: Schema.optionalKey(Schema.String),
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
          group_id__n: Schema.optionalKey(Schema.String),
          group__n: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          vlan_id__n: Schema.optionalKey(Schema.String),
          auth_type__n: Schema.optionalKey(Schema.String),
          auth_cipher__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(WirelessLANSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLans: t.procedure
    .input(Schema.toStandardSchemaV1(WritableWirelessLANSchema))
    .output(Schema.toStandardSchemaV1(WirelessLANSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessWirelessLans: t.procedure
    .input(Schema.toStandardSchemaV1(WritableWirelessLANSchema))
    .output(Schema.toStandardSchemaV1(WirelessLANSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLans: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLans: t.procedure
    .input(Schema.toStandardSchemaV1(WritableWirelessLANSchema))
    .output(Schema.toStandardSchemaV1(WirelessLANSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLansId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(WirelessLANSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          auth_cipher: Schema.optionalKey(Schema.Literals(['auto', 'tkip', 'aes'])),
          auth_psk: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          auth_type: Schema.optionalKey(
            Schema.Literals(['open', 'wep', 'wpa-personal', 'wpa-enterprise']),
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
          group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          ssid: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'reserved', 'disabled', 'deprecated']),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vlan: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WirelessLANSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLansId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWirelessWirelessLansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          auth_cipher: Schema.optionalKey(Schema.Literals(['auto', 'tkip', 'aes'])),
          auth_psk: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          auth_type: Schema.optionalKey(
            Schema.Literals(['open', 'wep', 'wpa-personal', 'wpa-enterprise']),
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
          group: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          ssid: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'reserved', 'disabled', 'deprecated']),
          ),
          tags: Schema.optionalKey(Schema.Array(NestedTagSchema)),
          tenant: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          vlan: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WirelessLANSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          ssid: Schema.optionalKey(Schema.String),
          auth_psk: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          created: Schema.optionalKey(Schema.String),
          last_updated: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          tenant_group_id: Schema.optionalKey(Schema.String),
          tenant_group: Schema.optionalKey(Schema.String),
          tenant_id: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          interface_a_id: Schema.optionalKey(Schema.String),
          interface_b_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          auth_type: Schema.optionalKey(Schema.String),
          auth_cipher: Schema.optionalKey(Schema.String),
          id__n: Schema.optionalKey(Schema.String),
          id__lte: Schema.optionalKey(Schema.String),
          id__lt: Schema.optionalKey(Schema.String),
          id__gte: Schema.optionalKey(Schema.String),
          id__gt: Schema.optionalKey(Schema.String),
          ssid__n: Schema.optionalKey(Schema.String),
          ssid__ic: Schema.optionalKey(Schema.String),
          ssid__nic: Schema.optionalKey(Schema.String),
          ssid__iew: Schema.optionalKey(Schema.String),
          ssid__niew: Schema.optionalKey(Schema.String),
          ssid__isw: Schema.optionalKey(Schema.String),
          ssid__nisw: Schema.optionalKey(Schema.String),
          ssid__ie: Schema.optionalKey(Schema.String),
          ssid__nie: Schema.optionalKey(Schema.String),
          ssid__empty: Schema.optionalKey(Schema.String),
          auth_psk__n: Schema.optionalKey(Schema.String),
          auth_psk__ic: Schema.optionalKey(Schema.String),
          auth_psk__nic: Schema.optionalKey(Schema.String),
          auth_psk__iew: Schema.optionalKey(Schema.String),
          auth_psk__niew: Schema.optionalKey(Schema.String),
          auth_psk__isw: Schema.optionalKey(Schema.String),
          auth_psk__nisw: Schema.optionalKey(Schema.String),
          auth_psk__ie: Schema.optionalKey(Schema.String),
          auth_psk__nie: Schema.optionalKey(Schema.String),
          auth_psk__empty: Schema.optionalKey(Schema.String),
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
          interface_a_id__n: Schema.optionalKey(Schema.String),
          interface_a_id__lte: Schema.optionalKey(Schema.String),
          interface_a_id__lt: Schema.optionalKey(Schema.String),
          interface_a_id__gte: Schema.optionalKey(Schema.String),
          interface_a_id__gt: Schema.optionalKey(Schema.String),
          interface_b_id__n: Schema.optionalKey(Schema.String),
          interface_b_id__lte: Schema.optionalKey(Schema.String),
          interface_b_id__lt: Schema.optionalKey(Schema.String),
          interface_b_id__gte: Schema.optionalKey(Schema.String),
          interface_b_id__gt: Schema.optionalKey(Schema.String),
          status__n: Schema.optionalKey(Schema.String),
          auth_type__n: Schema.optionalKey(Schema.String),
          auth_cipher__n: Schema.optionalKey(Schema.String),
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
          results: Schema.Array(WirelessLinkSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLinks: t.procedure
    .input(Schema.toStandardSchemaV1(WritableWirelessLinkSchema))
    .output(Schema.toStandardSchemaV1(WirelessLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessWirelessLinks: t.procedure
    .input(Schema.toStandardSchemaV1(WritableWirelessLinkSchema))
    .output(Schema.toStandardSchemaV1(WirelessLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLinks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLinks: t.procedure
    .input(Schema.toStandardSchemaV1(WritableWirelessLinkSchema))
    .output(Schema.toStandardSchemaV1(WirelessLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLinksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(WirelessLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLinksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          auth_cipher: Schema.optionalKey(Schema.Literals(['auto', 'tkip', 'aes'])),
          auth_psk: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          auth_type: Schema.optionalKey(
            Schema.Literals(['open', 'wep', 'wpa-personal', 'wpa-enterprise']),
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
          interface_a: Schema.Number.check(Schema.isInt()),
          interface_b: Schema.Number.check(Schema.isInt()),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          ssid: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ),
          ),
          status: Schema.optionalKey(Schema.Literals(['connected', 'planned', 'decommissioning'])),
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
    .output(Schema.toStandardSchemaV1(WirelessLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLinksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWirelessWirelessLinksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          auth_cipher: Schema.optionalKey(Schema.Literals(['auto', 'tkip', 'aes'])),
          auth_psk: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          auth_type: Schema.optionalKey(
            Schema.Literals(['open', 'wep', 'wpa-personal', 'wpa-enterprise']),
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
          interface_a: Schema.Number.check(Schema.isInt()),
          interface_b: Schema.Number.check(Schema.isInt()),
          last_updated: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          ssid: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ),
          ),
          status: Schema.optionalKey(Schema.Literals(['connected', 'planned', 'decommissioning'])),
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
    .output(Schema.toStandardSchemaV1(WirelessLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
