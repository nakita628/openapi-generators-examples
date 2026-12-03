import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.string().exactOptional(),
        date_added: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        family: z.number().exactOptional(),
        prefix: z.string().exactOptional(),
        rir_id: z.string().exactOptional(),
        rir: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        date_added__n: z.string().exactOptional(),
        date_added__lte: z.string().exactOptional(),
        date_added__lt: z.string().exactOptional(),
        date_added__gte: z.string().exactOptional(),
        date_added__gt: z.string().exactOptional(),
        rir_id__n: z.string().exactOptional(),
        rir__n: z.string().exactOptional(),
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
        results: z.array(AggregateSchema),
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
    .input(z.object({ id: z.int() }))
    .output(AggregateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamAggregatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        date_added: z.iso.date().nullable().exactOptional(),
        description: z.string().max(200).exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        prefix: z.string(),
        rir: z.int(),
        tags: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(AggregateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamAggregatesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamAggregatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        date_added: z.iso.date().nullable().exactOptional(),
        description: z.string().max(200).exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        prefix: z.string(),
        rir: z.int(),
        tags: z.array(z.string().min(1)).exactOptional(),
      }),
    )
    .output(AggregateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamIpAddresses: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        dns_name: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        family: z.number().exactOptional(),
        parent: z.string().exactOptional(),
        address: z.string().exactOptional(),
        mask_length: z.number().exactOptional(),
        vrf_id: z.string().exactOptional(),
        vrf: z.string().exactOptional(),
        device: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
        interface: z.string().exactOptional(),
        interface_id: z.string().exactOptional(),
        assigned_to_interface: z.string().exactOptional(),
        status: z.string().exactOptional(),
        role: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        dns_name__n: z.string().exactOptional(),
        dns_name__ic: z.string().exactOptional(),
        dns_name__nic: z.string().exactOptional(),
        dns_name__iew: z.string().exactOptional(),
        dns_name__niew: z.string().exactOptional(),
        dns_name__isw: z.string().exactOptional(),
        dns_name__nisw: z.string().exactOptional(),
        dns_name__ie: z.string().exactOptional(),
        dns_name__nie: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        vrf_id__n: z.string().exactOptional(),
        vrf__n: z.string().exactOptional(),
        virtual_machine_id__n: z.string().exactOptional(),
        virtual_machine__n: z.string().exactOptional(),
        interface__n: z.string().exactOptional(),
        interface_id__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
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
        results: z.array(IPAddressSchema),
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
    .input(z.object({ id: z.int() }))
    .output(IPAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamIpAddressesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        dns_name: z
          .string()
          .regex(/^[0-9A-Za-z._-]+$/)
          .max(255)
          .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
          .exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        interface: z.int().nullable().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        nat_inside: z
          .int()
          .nullable()
          .meta({ description: 'The IP for which this address is the "outside" IP' })
          .exactOptional(),
        nat_outside: z.int(),
        role: z
          .enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'])
          .meta({ description: 'The functional role of this IP' })
          .exactOptional(),
        status: z
          .enum(['active', 'reserved', 'deprecated', 'dhcp'])
          .meta({ description: 'The operational status of this IP' })
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(IPAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamIpAddressesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamIpAddressesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        dns_name: z
          .string()
          .regex(/^[0-9A-Za-z._-]+$/)
          .max(255)
          .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
          .exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        interface: z.int().nullable().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        nat_inside: z
          .int()
          .nullable()
          .meta({ description: 'The IP for which this address is the "outside" IP' })
          .exactOptional(),
        nat_outside: z.int(),
        role: z
          .enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'])
          .meta({ description: 'The functional role of this IP' })
          .exactOptional(),
        status: z
          .enum(['active', 'reserved', 'deprecated', 'dhcp'])
          .meta({ description: 'The operational status of this IP' })
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(IPAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixes: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        is_pool: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        family: z.number().exactOptional(),
        prefix: z.string().exactOptional(),
        within: z.string().exactOptional(),
        within_include: z.string().exactOptional(),
        contains: z.string().exactOptional(),
        mask_length: z.number().exactOptional(),
        vrf_id: z.string().exactOptional(),
        vrf: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        vlan_id: z.string().exactOptional(),
        vlan_vid: z.number().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        status: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        vrf_id__n: z.string().exactOptional(),
        vrf__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        vlan_id__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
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
        results: z.array(PrefixSchema),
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
    .input(z.object({ id: z.int() }))
    .output(PrefixSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamPrefixesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        is_pool: z
          .boolean()
          .meta({ description: 'All IP addresses within this prefix are considered usable' })
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        prefix: z.string().meta({ description: 'IPv4 or IPv6 network with mask' }),
        role: z
          .int()
          .nullable()
          .meta({ description: 'The primary function of this prefix' })
          .exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z
          .enum(['container', 'active', 'reserved', 'deprecated'])
          .meta({ description: 'Operational status of this prefix' })
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        vlan: z.int().nullable().exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(PrefixSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamPrefixesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamPrefixesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        is_pool: z
          .boolean()
          .meta({ description: 'All IP addresses within this prefix are considered usable' })
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        prefix: z.string().meta({ description: 'IPv4 or IPv6 network with mask' }),
        role: z
          .int()
          .nullable()
          .meta({ description: 'The primary function of this prefix' })
          .exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z
          .enum(['container', 'active', 'reserved', 'deprecated'])
          .meta({ description: 'Operational status of this prefix' })
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        vlan: z.int().nullable().exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(PrefixSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixesIdAvailableIps: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(AvailableIPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamPrefixesIdAvailableIps: t.procedure
    .input(
      z.object({
        id: z.int(),
        address: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        family: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(z.array(AvailableIPSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixesIdAvailablePrefixes: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(AvailablePrefixSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamPrefixesIdAvailablePrefixes: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        is_pool: z
          .boolean()
          .meta({ description: 'All IP addresses within this prefix are considered usable' })
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        prefix: z.string().meta({ description: 'IPv4 or IPv6 network with mask' }),
        role: z
          .int()
          .nullable()
          .meta({ description: 'The primary function of this prefix' })
          .exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z
          .enum(['container', 'active', 'reserved', 'deprecated'])
          .meta({ description: 'Operational status of this prefix' })
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        vlan: z.int().nullable().exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(z.array(AvailablePrefixSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRirs: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        is_private: z.string().exactOptional(),
        description: z.string().exactOptional(),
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
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(RIRSchema),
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
    .input(z.object({ id: z.int() }))
    .output(RIRSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRirsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        aggregate_count: z.int().meta({ readOnly: true }).exactOptional(),
        description: z.string().max(200).exactOptional(),
        is_private: z
          .boolean()
          .meta({ description: 'IP space managed by this RIR is considered private' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
      }),
    )
    .output(RIRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRirsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamRirsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        aggregate_count: z.int().meta({ readOnly: true }).exactOptional(),
        description: z.string().max(200).exactOptional(),
        is_private: z
          .boolean()
          .meta({ description: 'IP space managed by this RIR is considered private' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
      }),
    )
    .output(RIRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRoles: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(RoleSchema),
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
    .input(z.object({ id: z.int() }))
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRolesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRolesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamRolesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamServices: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        port: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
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
        protocol__n: z.string().exactOptional(),
        port__n: z.string().exactOptional(),
        port__lte: z.string().exactOptional(),
        port__lt: z.string().exactOptional(),
        port__gte: z.string().exactOptional(),
        port__gt: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_machine_id__n: z.string().exactOptional(),
        virtual_machine__n: z.string().exactOptional(),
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
        results: z.array(ServiceSchema),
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
    .input(z.object({ id: z.int() }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamServicesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int().nullable().exactOptional(),
        ipaddresses: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(30),
        port: z.int().min(1).max(65535),
        protocol: z.enum(['tcp', 'udp']),
        tags: z.array(z.string().min(1)).exactOptional(),
        virtual_machine: z.int().nullable().exactOptional(),
      }),
    )
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamServicesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamServicesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int().nullable().exactOptional(),
        ipaddresses: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(30),
        port: z.int().min(1).max(65535),
        protocol: z.enum(['tcp', 'udp']),
        tags: z.array(z.string().min(1)).exactOptional(),
        virtual_machine: z.int().nullable().exactOptional(),
      }),
    )
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlanGroups: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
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
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(VLANGroupSchema),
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
    .input(z.object({ id: z.int() }))
    .output(VLANGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVlanGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        site: z.int().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVlanGroupsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamVlanGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        site: z.int().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlans: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        vid: z.string().exactOptional(),
        name: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        status: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        vid__n: z.string().exactOptional(),
        vid__lte: z.string().exactOptional(),
        vid__lt: z.string().exactOptional(),
        vid__gte: z.string().exactOptional(),
        vid__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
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
        results: z.array(VLANSchema),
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
    .input(z.object({ id: z.int() }))
    .output(VLANSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVlansId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(64),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        role: z.int().nullable().exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        vid: z.int().min(1).max(4094),
      }),
    )
    .output(VLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVlansId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamVlansId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(64),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        role: z.int().nullable().exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        vid: z.int().min(1).max(4094),
      }),
    )
    .output(VLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVrfs: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        rd: z.string().exactOptional(),
        enforce_unique: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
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
        rd__n: z.string().exactOptional(),
        rd__ic: z.string().exactOptional(),
        rd__nic: z.string().exactOptional(),
        rd__iew: z.string().exactOptional(),
        rd__niew: z.string().exactOptional(),
        rd__isw: z.string().exactOptional(),
        rd__nisw: z.string().exactOptional(),
        rd__ie: z.string().exactOptional(),
        rd__nie: z.string().exactOptional(),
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
        results: z.array(VRFSchema),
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
    .input(z.object({ id: z.int() }))
    .output(VRFSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVrfsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        enforce_unique: z
          .boolean()
          .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
          .exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rd: z
          .string()
          .max(21)
          .nullable()
          .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
      }),
    )
    .output(VRFSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVrfsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamVrfsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        enforce_unique: z
          .boolean()
          .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
          .exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rd: z
          .string()
          .max(21)
          .nullable()
          .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
      }),
    )
    .output(VRFSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
