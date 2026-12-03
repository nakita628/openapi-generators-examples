import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ClusterGroupSchema,
  ClusterSchema,
  ClusterTypeSchema,
  VirtualMachineInterfaceSchema,
  VirtualMachineWithConfigContextSchema,
  WritableClusterSchema,
  WritableVirtualMachineInterfaceSchema,
  WritableVirtualMachineWithConfigContextSchema,
} from '../components'

const t = initTRPC.create()

export const virtualizationRouter = t.router({
  getVirtualizationClusterGroups: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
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
        results: v.array(ClusterGroupSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualizationClusterGroups: t.procedure
    .input(ClusterGroupSchema)
    .output(ClusterGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationClusterGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ClusterGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationClusterGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cluster_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(ClusterGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationClusterGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVirtualizationClusterGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cluster_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(ClusterGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationClusterTypes: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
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
        results: v.array(ClusterTypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualizationClusterTypes: t.procedure
    .input(ClusterTypeSchema)
    .output(ClusterTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationClusterTypesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ClusterTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationClusterTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cluster_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(ClusterTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationClusterTypesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVirtualizationClusterTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cluster_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(ClusterTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationClusters: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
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
          type_id: v.string(),
          type: v.string(),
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
          type_id__n: v.string(),
          type__n: v.string(),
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
        results: v.array(ClusterSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualizationClusters: t.procedure
    .input(WritableClusterSchema)
    .output(ClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationClustersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ClusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationClustersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        comments: v.optional(v.string()),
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
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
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
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.pipe(v.number(), v.integer()),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(ClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationClustersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVirtualizationClustersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        comments: v.optional(v.string()),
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
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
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
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.pipe(v.number(), v.integer()),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(ClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationInterfaces: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          enabled: v.string(),
          mtu: v.string(),
          q: v.string(),
          virtual_machine_id: v.string(),
          virtual_machine: v.string(),
          mac_address: v.string(),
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
          mtu__n: v.string(),
          mtu__lte: v.string(),
          mtu__lt: v.string(),
          mtu__gte: v.string(),
          mtu__gt: v.string(),
          virtual_machine_id__n: v.string(),
          virtual_machine__n: v.string(),
          mac_address__n: v.string(),
          mac_address__ic: v.string(),
          mac_address__nic: v.string(),
          mac_address__iew: v.string(),
          mac_address__niew: v.string(),
          mac_address__isw: v.string(),
          mac_address__nisw: v.string(),
          mac_address__ie: v.string(),
          mac_address__nie: v.string(),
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
        results: v.array(VirtualMachineInterfaceSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualizationInterfaces: t.procedure
    .input(WritableVirtualMachineInterfaceSchema)
    .output(VirtualMachineInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationInterfacesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(VirtualMachineInterfaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationInterfacesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        enabled: v.optional(v.boolean()),
        mac_address: v.optional(v.nullable(v.string())),
        mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
        mtu: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536))),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        tagged_vlans: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.picklist([
          'virtual',
          'lag',
          '100base-tx',
          '1000base-t',
          '2.5gbase-t',
          '5gbase-t',
          '10gbase-t',
          '10gbase-cx4',
          '1000base-x-gbic',
          '1000base-x-sfp',
          '10gbase-x-sfpp',
          '10gbase-x-xfp',
          '10gbase-x-xenpak',
          '10gbase-x-x2',
          '25gbase-x-sfp28',
          '40gbase-x-qsfpp',
          '50gbase-x-sfp28',
          '100gbase-x-cfp',
          '100gbase-x-cfp2',
          '200gbase-x-cfp2',
          '100gbase-x-cfp4',
          '100gbase-x-cpak',
          '100gbase-x-qsfp28',
          '200gbase-x-qsfp56',
          '400gbase-x-qsfpdd',
          '400gbase-x-osfp',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'gsm',
          'cdma',
          'lte',
          'sonet-oc3',
          'sonet-oc12',
          'sonet-oc48',
          'sonet-oc192',
          'sonet-oc768',
          'sonet-oc1920',
          'sonet-oc3840',
          '1gfc-sfp',
          '2gfc-sfp',
          '4gfc-sfp',
          '8gfc-sfpp',
          '16gfc-sfpp',
          '32gfc-sfp28',
          '128gfc-sfp28',
          'infiniband-sdr',
          'infiniband-ddr',
          'infiniband-qdr',
          'infiniband-fdr10',
          'infiniband-fdr',
          'infiniband-edr',
          'infiniband-hdr',
          'infiniband-ndr',
          'infiniband-xdr',
          't1',
          'e1',
          't3',
          'e3',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
        untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        virtual_machine: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(VirtualMachineInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationInterfacesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVirtualizationInterfacesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        enabled: v.optional(v.boolean()),
        mac_address: v.optional(v.nullable(v.string())),
        mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
        mtu: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536))),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        tagged_vlans: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.picklist([
          'virtual',
          'lag',
          '100base-tx',
          '1000base-t',
          '2.5gbase-t',
          '5gbase-t',
          '10gbase-t',
          '10gbase-cx4',
          '1000base-x-gbic',
          '1000base-x-sfp',
          '10gbase-x-sfpp',
          '10gbase-x-xfp',
          '10gbase-x-xenpak',
          '10gbase-x-x2',
          '25gbase-x-sfp28',
          '40gbase-x-qsfpp',
          '50gbase-x-sfp28',
          '100gbase-x-cfp',
          '100gbase-x-cfp2',
          '200gbase-x-cfp2',
          '100gbase-x-cfp4',
          '100gbase-x-cpak',
          '100gbase-x-qsfp28',
          '200gbase-x-qsfp56',
          '400gbase-x-qsfpdd',
          '400gbase-x-osfp',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'gsm',
          'cdma',
          'lte',
          'sonet-oc3',
          'sonet-oc12',
          'sonet-oc48',
          'sonet-oc192',
          'sonet-oc768',
          'sonet-oc1920',
          'sonet-oc3840',
          '1gfc-sfp',
          '2gfc-sfp',
          '4gfc-sfp',
          '8gfc-sfpp',
          '16gfc-sfpp',
          '32gfc-sfp28',
          '128gfc-sfp28',
          'infiniband-sdr',
          'infiniband-ddr',
          'infiniband-qdr',
          'infiniband-fdr10',
          'infiniband-fdr',
          'infiniband-edr',
          'infiniband-hdr',
          'infiniband-ndr',
          'infiniband-xdr',
          't1',
          'e1',
          't3',
          'e3',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
        untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        virtual_machine: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(VirtualMachineInterfaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationVirtualMachines: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          cluster: v.string(),
          vcpus: v.string(),
          memory: v.string(),
          disk: v.string(),
          local_context_data: v.string(),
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
          status: v.string(),
          cluster_group_id: v.string(),
          cluster_group: v.string(),
          cluster_type_id: v.string(),
          cluster_type: v.string(),
          cluster_id: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          role_id: v.string(),
          role: v.string(),
          platform_id: v.string(),
          platform: v.string(),
          mac_address: v.string(),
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
          cluster__n: v.string(),
          vcpus__n: v.string(),
          vcpus__lte: v.string(),
          vcpus__lt: v.string(),
          vcpus__gte: v.string(),
          vcpus__gt: v.string(),
          memory__n: v.string(),
          memory__lte: v.string(),
          memory__lt: v.string(),
          memory__gte: v.string(),
          memory__gt: v.string(),
          disk__n: v.string(),
          disk__lte: v.string(),
          disk__lt: v.string(),
          disk__gte: v.string(),
          disk__gt: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          status__n: v.string(),
          cluster_group_id__n: v.string(),
          cluster_group__n: v.string(),
          cluster_type_id__n: v.string(),
          cluster_type__n: v.string(),
          cluster_id__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          platform_id__n: v.string(),
          platform__n: v.string(),
          mac_address__n: v.string(),
          mac_address__ic: v.string(),
          mac_address__nic: v.string(),
          mac_address__iew: v.string(),
          mac_address__niew: v.string(),
          mac_address__isw: v.string(),
          mac_address__nisw: v.string(),
          mac_address__ie: v.string(),
          mac_address__nie: v.string(),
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
        results: v.array(VirtualMachineWithConfigContextSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualizationVirtualMachines: t.procedure
    .input(WritableVirtualMachineWithConfigContextSchema)
    .output(VirtualMachineWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualizationVirtualMachinesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(VirtualMachineWithConfigContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVirtualizationVirtualMachinesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cluster: v.pipe(v.number(), v.integer()),
        comments: v.optional(v.string()),
        config_context: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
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
        disk: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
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
        local_context_data: v.optional(v.nullable(v.string())),
        memory: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        status: v.optional(
          v.picklist(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vcpus: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
        ),
      }),
    )
    .output(VirtualMachineWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualizationVirtualMachinesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVirtualizationVirtualMachinesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cluster: v.pipe(v.number(), v.integer()),
        comments: v.optional(v.string()),
        config_context: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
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
        disk: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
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
        local_context_data: v.optional(v.nullable(v.string())),
        memory: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        status: v.optional(
          v.picklist(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vcpus: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
        ),
      }),
    )
    .output(VirtualMachineWithConfigContextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
