import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AggregateSchema,
  AvailableIPSchema,
  AvailablePrefixSchema,
  IPAddressSchema,
  PrefixSchema,
  RIRSchema,
  RoleSchema,
  ServiceSchema,
  VLANGroupSchema,
  VLANSchema,
  VRFSchema,
  WritableAggregateSchema,
  WritableIPAddressSchema,
  WritablePrefixSchema,
  WritableServiceSchema,
  WritableVLANGroupSchema,
  WritableVLANSchema,
  WritableVRFSchema,
} from '../components'

const t = initTRPC.create()

export const ipamRouter = t.router({
  getIpamAggregates: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          date_added: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          family: v.number(),
          prefix: v.string(),
          rir_id: v.string(),
          rir: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          date_added__n: v.string(),
          date_added__lte: v.string(),
          date_added__lt: v.string(),
          date_added__gte: v.string(),
          date_added__gt: v.string(),
          rir_id__n: v.string(),
          rir__n: v.string(),
          tag__n: v.string(),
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
        results: v.array(AggregateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamAggregates: t.procedure
    .input(WritableAggregateSchema)
    .output(AggregateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamAggregatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AggregateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamAggregatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        date_added: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        prefix: v.string(),
        rir: v.pipe(v.number(), v.integer()),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      }),
    )
    .output(AggregateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamAggregatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamAggregatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        date_added: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        prefix: v.string(),
        rir: v.pipe(v.number(), v.integer()),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      }),
    )
    .output(AggregateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamIpAddresses: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          dns_name: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          family: v.number(),
          parent: v.string(),
          address: v.string(),
          mask_length: v.number(),
          vrf_id: v.string(),
          vrf: v.string(),
          device: v.string(),
          device_id: v.string(),
          virtual_machine_id: v.string(),
          virtual_machine: v.string(),
          interface: v.string(),
          interface_id: v.string(),
          assigned_to_interface: v.string(),
          status: v.string(),
          role: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          dns_name__n: v.string(),
          dns_name__ic: v.string(),
          dns_name__nic: v.string(),
          dns_name__iew: v.string(),
          dns_name__niew: v.string(),
          dns_name__isw: v.string(),
          dns_name__nisw: v.string(),
          dns_name__ie: v.string(),
          dns_name__nie: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          vrf_id__n: v.string(),
          vrf__n: v.string(),
          virtual_machine_id__n: v.string(),
          virtual_machine__n: v.string(),
          interface__n: v.string(),
          interface_id__n: v.string(),
          status__n: v.string(),
          role__n: v.string(),
          tag__n: v.string(),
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
        results: v.array(IPAddressSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamIpAddresses: t.procedure
    .input(WritableIPAddressSchema)
    .output(IPAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamIpAddressesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(IPAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamIpAddressesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        dns_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9A-Za-z._-]+$/), v.maxCodePoints(255)),
            v.description('Hostname or FQDN (not case-sensitive)'),
          ),
        ),
        family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        interface: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        nat_inside: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The IP for which this address is the "outside" IP'),
          ),
        ),
        nat_outside: v.pipe(v.number(), v.integer()),
        role: v.optional(
          v.pipe(
            v.picklist(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp']),
            v.description('The functional role of this IP'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'reserved', 'deprecated', 'dhcp']),
            v.description('The operational status of this IP'),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(IPAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamIpAddressesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamIpAddressesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        address: v.pipe(v.string(), v.description('IPv4 or IPv6 address (with mask)')),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        dns_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9A-Za-z._-]+$/), v.maxCodePoints(255)),
            v.description('Hostname or FQDN (not case-sensitive)'),
          ),
        ),
        family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        interface: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        nat_inside: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The IP for which this address is the "outside" IP'),
          ),
        ),
        nat_outside: v.pipe(v.number(), v.integer()),
        role: v.optional(
          v.pipe(
            v.picklist(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp']),
            v.description('The functional role of this IP'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'reserved', 'deprecated', 'dhcp']),
            v.description('The operational status of this IP'),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(IPAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixes: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          is_pool: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          family: v.number(),
          prefix: v.string(),
          within: v.string(),
          within_include: v.string(),
          contains: v.string(),
          mask_length: v.number(),
          vrf_id: v.string(),
          vrf: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          vlan_id: v.string(),
          vlan_vid: v.number(),
          role_id: v.string(),
          role: v.string(),
          status: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          vrf_id__n: v.string(),
          vrf__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          vlan_id__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          status__n: v.string(),
          tag__n: v.string(),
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
        results: v.array(PrefixSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamPrefixes: t.procedure
    .input(WritablePrefixSchema)
    .output(PrefixSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PrefixSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamPrefixesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        is_pool: v.optional(
          v.pipe(
            v.boolean(),
            v.description('All IP addresses within this prefix are considered usable'),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        prefix: v.pipe(v.string(), v.description('IPv4 or IPv6 network with mask')),
        role: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The primary function of this prefix'),
          ),
        ),
        site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(
          v.pipe(
            v.picklist(['container', 'active', 'reserved', 'deprecated']),
            v.description('Operational status of this prefix'),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(PrefixSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamPrefixesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamPrefixesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        is_pool: v.optional(
          v.pipe(
            v.boolean(),
            v.description('All IP addresses within this prefix are considered usable'),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        prefix: v.pipe(v.string(), v.description('IPv4 or IPv6 network with mask')),
        role: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The primary function of this prefix'),
          ),
        ),
        site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(
          v.pipe(
            v.picklist(['container', 'active', 'reserved', 'deprecated']),
            v.description('Operational status of this prefix'),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(PrefixSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixesIdAvailableIps: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(AvailableIPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamPrefixesIdAvailableIps: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        address: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        family: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(v.array(AvailableIPSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixesIdAvailablePrefixes: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(AvailablePrefixSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamPrefixesIdAvailablePrefixes: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        family: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        is_pool: v.optional(
          v.pipe(
            v.boolean(),
            v.description('All IP addresses within this prefix are considered usable'),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        prefix: v.pipe(v.string(), v.description('IPv4 or IPv6 network with mask')),
        role: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The primary function of this prefix'),
          ),
        ),
        site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(
          v.pipe(
            v.picklist(['container', 'active', 'reserved', 'deprecated']),
            v.description('Operational status of this prefix'),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(v.array(AvailablePrefixSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRirs: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          is_private: v.string(),
          description: v.string(),
          q: v.string(),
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
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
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
        results: v.array(RIRSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamRirs: t.procedure
    .input(RIRSchema)
    .output(RIRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRirsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RIRSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRirsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        aggregate_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        is_private: v.optional(
          v.pipe(v.boolean(), v.description('IP space managed by this RIR is considered private')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(RIRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRirsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamRirsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        aggregate_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        is_private: v.optional(
          v.pipe(v.boolean(), v.description('IP space managed by this RIR is considered private')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(RIRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRoles: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          q: v.string(),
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
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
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
        results: v.array(RoleSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamRoles: t.procedure
    .input(RoleSchema)
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRolesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRolesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        prefix_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        vlan_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRolesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamRolesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        prefix_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        vlan_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamServices: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          protocol: v.string(),
          port: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_machine_id: v.string(),
          virtual_machine: v.string(),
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
          protocol__n: v.string(),
          port__n: v.string(),
          port__lte: v.string(),
          port__lt: v.string(),
          port__gte: v.string(),
          port__gt: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_machine_id__n: v.string(),
          virtual_machine__n: v.string(),
          tag__n: v.string(),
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
        results: v.array(ServiceSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamServices: t.procedure
    .input(WritableServiceSchema)
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamServicesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamServicesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        ipaddresses: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
        port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
        protocol: v.picklist(['tcp', 'udp']),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        virtual_machine: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamServicesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamServicesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        ipaddresses: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
        port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
        protocol: v.picklist(['tcp', 'udp']),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        virtual_machine: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlanGroups: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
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
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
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
        results: v.array(VLANGroupSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamVlanGroups: t.procedure
    .input(WritableVLANGroupSchema)
    .output(VLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlanGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(VLANGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVlanGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        vlan_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(VLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVlanGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamVlanGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        vlan_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(VLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlans: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          vid: v.string(),
          name: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          group_id: v.string(),
          group: v.string(),
          role_id: v.string(),
          role: v.string(),
          status: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          vid__n: v.string(),
          vid__lte: v.string(),
          vid__lt: v.string(),
          vid__gte: v.string(),
          vid__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          status__n: v.string(),
          tag__n: v.string(),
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
        results: v.array(VLANSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamVlans: t.procedure
    .input(WritableVLANSchema)
    .output(VLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlansId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(VLANSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVlansId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        prefix_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.picklist(['active', 'reserved', 'deprecated'])),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
      }),
    )
    .output(VLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVlansId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamVlansId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        prefix_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.picklist(['active', 'reserved', 'deprecated'])),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vid: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4094)),
      }),
    )
    .output(VLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVrfs: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          rd: v.string(),
          enforce_unique: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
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
          rd__n: v.string(),
          rd__ic: v.string(),
          rd__nic: v.string(),
          rd__iew: v.string(),
          rd__niew: v.string(),
          rd__isw: v.string(),
          rd__nisw: v.string(),
          rd__ie: v.string(),
          rd__nie: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          tag__n: v.string(),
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
        results: v.array(VRFSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamVrfs: t.procedure
    .input(WritableVRFSchema)
    .output(VRFSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVrfsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(VRFSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVrfsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        enforce_unique: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Prevent duplicate prefixes/IP addresses within this VRF'),
          ),
        ),
        ipaddress_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        prefix_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        rd: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
            v.description('Unique route distinguisher (as defined in RFC 4364)'),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(VRFSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVrfsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIpamVrfsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        enforce_unique: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Prevent duplicate prefixes/IP addresses within this VRF'),
          ),
        ),
        ipaddress_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        prefix_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        rd: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(21))),
            v.description('Unique route distinguisher (as defined in RFC 4364)'),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(VRFSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
