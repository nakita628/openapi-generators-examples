import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ASNSchema,
  AggregateSchema,
  AvailableIPSchema,
  AvailablePrefixSchema,
  AvailableVLANSchema,
  CableSchema,
  CableTerminationSchema,
  CircuitSchema,
  CircuitTerminationSchema,
  CircuitTypeSchema,
  ClusterGroupSchema,
  ClusterSchema,
  ClusterTypeSchema,
  ConfigContextSchema,
  ConsolePortSchema,
  ConsolePortTemplateSchema,
  ConsoleServerPortSchema,
  ConsoleServerPortTemplateSchema,
  ContactAssignmentSchema,
  ContactGroupSchema,
  ContactRoleSchema,
  ContactSchema,
  ContentTypeSchema,
  CustomFieldSchema,
  CustomLinkSchema,
  DeviceBaySchema,
  DeviceBayTemplateSchema,
  DeviceNAPALMSchema,
  DeviceRoleSchema,
  DeviceSchema,
  DeviceTypeSchema,
  DeviceWithConfigContextSchema,
  ExportTemplateSchema,
  FHRPGroupAssignmentSchema,
  FHRPGroupSchema,
  FrontPortSchema,
  FrontPortTemplateSchema,
  GenericObjectSchema,
  GroupSchema,
  IPAddressSchema,
  IPNetworkSchema,
  IPRangeSchema,
  ImageAttachmentSchema,
  InterfaceSchema,
  InterfaceTemplateSchema,
  InventoryItemRoleSchema,
  InventoryItemSchema,
  InventoryItemTemplateSchema,
  JobResultSchema,
  JournalEntrySchema,
  L2VPNSchema,
  L2VPNTerminationSchema,
  LocationSchema,
  ManufacturerSchema,
  ModuleBaySchema,
  ModuleBayTemplateSchema,
  ModuleSchema,
  ModuleTypeSchema,
  NestedCableSchema,
  NestedDeviceSchema,
  NestedIPAddressSchema,
  NestedTagSchema,
  ObjectChangeSchema,
  ObjectPermissionSchema,
  PlatformSchema,
  PowerFeedSchema,
  PowerOutletSchema,
  PowerOutletTemplateSchema,
  PowerPanelSchema,
  PowerPortSchema,
  PowerPortTemplateSchema,
  PrefixSchema,
  ProviderNetworkSchema,
  ProviderSchema,
  RIRSchema,
  RackReservationSchema,
  RackRoleSchema,
  RackSchema,
  RackUnitSchema,
  RearPortSchema,
  RearPortTemplateSchema,
  RegionSchema,
  RoleSchema,
  RouteTargetSchema,
  SavedFilterSchema,
  ServiceSchema,
  ServiceTemplateSchema,
  SiteGroupSchema,
  SiteSchema,
  TagSchema,
  TenantGroupSchema,
  TenantSchema,
  TokenSchema,
  UserSchema,
  VLANGroupSchema,
  VLANSchema,
  VMInterfaceSchema,
  VRFSchema,
  VirtualChassisSchema,
  VirtualDeviceContextSchema,
  VirtualMachineWithConfigContextSchema,
  WebhookSchema,
  WirelessLANGroupSchema,
  WirelessLANSchema,
  WirelessLinkSchema,
  WritableASNSchema,
  WritableAggregateSchema,
  WritableCableSchema,
  WritableCircuitSchema,
  WritableCircuitTerminationSchema,
  WritableClusterSchema,
  WritableConfigContextSchema,
  WritableConsolePortSchema,
  WritableConsolePortTemplateSchema,
  WritableConsoleServerPortSchema,
  WritableConsoleServerPortTemplateSchema,
  WritableContactAssignmentSchema,
  WritableContactGroupSchema,
  WritableContactSchema,
  WritableCustomFieldSchema,
  WritableDeviceBaySchema,
  WritableDeviceBayTemplateSchema,
  WritableDeviceTypeSchema,
  WritableDeviceWithConfigContextSchema,
  WritableFHRPGroupAssignmentSchema,
  WritableFrontPortSchema,
  WritableFrontPortTemplateSchema,
  WritableIPAddressSchema,
  WritableIPRangeSchema,
  WritableInterfaceSchema,
  WritableInterfaceTemplateSchema,
  WritableInventoryItemSchema,
  WritableInventoryItemTemplateSchema,
  WritableJournalEntrySchema,
  WritableL2VPNSchema,
  WritableL2VPNTerminationSchema,
  WritableLocationSchema,
  WritableModuleBaySchema,
  WritableModuleBayTemplateSchema,
  WritableModuleSchema,
  WritableModuleTypeSchema,
  WritableObjectPermissionSchema,
  WritablePlatformSchema,
  WritablePowerFeedSchema,
  WritablePowerOutletSchema,
  WritablePowerOutletTemplateSchema,
  WritablePowerPanelSchema,
  WritablePowerPortSchema,
  WritablePowerPortTemplateSchema,
  WritablePrefixSchema,
  WritableProviderNetworkSchema,
  WritableProviderSchema,
  WritableRackReservationSchema,
  WritableRackSchema,
  WritableRearPortSchema,
  WritableRearPortTemplateSchema,
  WritableRegionSchema,
  WritableRouteTargetSchema,
  WritableServiceSchema,
  WritableServiceTemplateSchema,
  WritableSiteGroupSchema,
  WritableSiteSchema,
  WritableTenantGroupSchema,
  WritableTenantSchema,
  WritableTokenSchema,
  WritableUserSchema,
  WritableVLANSchema,
  WritableVMInterfaceSchema,
  WritableVRFSchema,
  WritableVirtualChassisSchema,
  WritableVirtualDeviceContextSchema,
  WritableVirtualMachineWithConfigContextSchema,
  WritableWirelessLANGroupSchema,
  WritableWirelessLANSchema,
  WritableWirelessLinkSchema,
} from './components'

export const contract = {
  getCircuitsCircuitTerminations: oc
    .route({ method: 'GET', path: '/circuits/circuit-terminations/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        term_side: z.string().exactOptional(),
        port_speed: z.string().exactOptional(),
        upstream_speed: z.string().exactOptional(),
        xconnect_id: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        circuit_id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        provider_network_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        term_side__n: z.string().exactOptional(),
        port_speed__n: z.string().exactOptional(),
        port_speed__lte: z.string().exactOptional(),
        port_speed__lt: z.string().exactOptional(),
        port_speed__gte: z.string().exactOptional(),
        port_speed__gt: z.string().exactOptional(),
        upstream_speed__n: z.string().exactOptional(),
        upstream_speed__lte: z.string().exactOptional(),
        upstream_speed__lt: z.string().exactOptional(),
        upstream_speed__gte: z.string().exactOptional(),
        upstream_speed__gt: z.string().exactOptional(),
        xconnect_id__n: z.string().exactOptional(),
        xconnect_id__ic: z.string().exactOptional(),
        xconnect_id__nic: z.string().exactOptional(),
        xconnect_id__iew: z.string().exactOptional(),
        xconnect_id__niew: z.string().exactOptional(),
        xconnect_id__isw: z.string().exactOptional(),
        xconnect_id__nisw: z.string().exactOptional(),
        xconnect_id__ie: z.string().exactOptional(),
        xconnect_id__nie: z.string().exactOptional(),
        xconnect_id__empty: z.string().exactOptional(),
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
        cable_end__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        circuit_id__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        provider_network_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(CircuitTerminationSchema),
      }),
    ),
  postCircuitsCircuitTerminations: oc
    .route({
      method: 'POST',
      path: '/circuits/circuit-terminations/',
      tags: ['circuits'],
      successStatus: 201,
    })
    .input(WritableCircuitTerminationSchema)
    .output(CircuitTerminationSchema),
  putCircuitsCircuitTerminations: oc
    .route({ method: 'PUT', path: '/circuits/circuit-terminations/', tags: ['circuits'] })
    .input(WritableCircuitTerminationSchema)
    .output(CircuitTerminationSchema),
  deleteCircuitsCircuitTerminations: oc.route({
    method: 'DELETE',
    path: '/circuits/circuit-terminations/',
    tags: ['circuits'],
    successStatus: 204,
  }),
  patchCircuitsCircuitTerminations: oc
    .route({ method: 'PATCH', path: '/circuits/circuit-terminations/', tags: ['circuits'] })
    .input(WritableCircuitTerminationSchema)
    .output(CircuitTerminationSchema),
  getCircuitsCircuitTerminationsId: oc
    .route({ method: 'GET', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(CircuitTerminationSchema),
  putCircuitsCircuitTerminationsId: oc
    .route({ method: 'PUT', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        circuit: z.int(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        port_speed: z.int().min(0).max(2147483647).nullable().exactOptional(),
        pp_info: z.string().max(100).exactOptional(),
        provider_network: z.int().nullable().exactOptional(),
        site: z.int().nullable().exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        term_side: z.enum(['A', 'Z']),
        upstream_speed: z
          .int()
          .min(0)
          .max(2147483647)
          .nullable()
          .meta({ description: 'Upstream speed, if different from port speed' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        xconnect_id: z.string().max(50).exactOptional(),
      }),
    )
    .output(CircuitTerminationSchema),
  deleteCircuitsCircuitTerminationsId: oc
    .route({
      method: 'DELETE',
      path: '/circuits/circuit-terminations/{id}/',
      tags: ['circuits'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchCircuitsCircuitTerminationsId: oc
    .route({ method: 'PATCH', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        circuit: z.int(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        port_speed: z.int().min(0).max(2147483647).nullable().exactOptional(),
        pp_info: z.string().max(100).exactOptional(),
        provider_network: z.int().nullable().exactOptional(),
        site: z.int().nullable().exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        term_side: z.enum(['A', 'Z']),
        upstream_speed: z
          .int()
          .min(0)
          .max(2147483647)
          .nullable()
          .meta({ description: 'Upstream speed, if different from port speed' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        xconnect_id: z.string().max(50).exactOptional(),
      }),
    )
    .output(CircuitTerminationSchema),
  getCircuitsCircuitTerminationsIdPaths: oc
    .route({
      method: 'GET',
      path: '/circuits/circuit-terminations/{id}/paths/',
      tags: ['circuits'],
      description: 'Return all CablePaths which traverse a given pass-through port.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(CircuitTerminationSchema),
  getCircuitsCircuitTypes: oc
    .route({ method: 'GET', path: '/circuits/circuit-types/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(CircuitTypeSchema),
      }),
    ),
  postCircuitsCircuitTypes: oc
    .route({
      method: 'POST',
      path: '/circuits/circuit-types/',
      tags: ['circuits'],
      successStatus: 201,
    })
    .input(CircuitTypeSchema)
    .output(CircuitTypeSchema),
  putCircuitsCircuitTypes: oc
    .route({ method: 'PUT', path: '/circuits/circuit-types/', tags: ['circuits'] })
    .input(CircuitTypeSchema)
    .output(CircuitTypeSchema),
  deleteCircuitsCircuitTypes: oc.route({
    method: 'DELETE',
    path: '/circuits/circuit-types/',
    tags: ['circuits'],
    successStatus: 204,
  }),
  patchCircuitsCircuitTypes: oc
    .route({ method: 'PATCH', path: '/circuits/circuit-types/', tags: ['circuits'] })
    .input(CircuitTypeSchema)
    .output(CircuitTypeSchema),
  getCircuitsCircuitTypesId: oc
    .route({ method: 'GET', path: '/circuits/circuit-types/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(CircuitTypeSchema),
  putCircuitsCircuitTypesId: oc
    .route({ method: 'PUT', path: '/circuits/circuit-types/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(CircuitTypeSchema),
  deleteCircuitsCircuitTypesId: oc
    .route({
      method: 'DELETE',
      path: '/circuits/circuit-types/{id}/',
      tags: ['circuits'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchCircuitsCircuitTypesId: oc
    .route({ method: 'PATCH', path: '/circuits/circuit-types/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(CircuitTypeSchema),
  getCircuitsCircuits: oc
    .route({ method: 'GET', path: '/circuits/circuits/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        cid: z.string().exactOptional(),
        description: z.string().exactOptional(),
        install_date: z.string().exactOptional(),
        termination_date: z.string().exactOptional(),
        commit_rate: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        provider_id: z.string().exactOptional(),
        provider: z.string().exactOptional(),
        provider_network_id: z.string().exactOptional(),
        type_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        status: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        cid__n: z.string().exactOptional(),
        cid__ic: z.string().exactOptional(),
        cid__nic: z.string().exactOptional(),
        cid__iew: z.string().exactOptional(),
        cid__niew: z.string().exactOptional(),
        cid__isw: z.string().exactOptional(),
        cid__nisw: z.string().exactOptional(),
        cid__ie: z.string().exactOptional(),
        cid__nie: z.string().exactOptional(),
        cid__empty: z.string().exactOptional(),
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
        install_date__n: z.string().exactOptional(),
        install_date__lte: z.string().exactOptional(),
        install_date__lt: z.string().exactOptional(),
        install_date__gte: z.string().exactOptional(),
        install_date__gt: z.string().exactOptional(),
        termination_date__n: z.string().exactOptional(),
        termination_date__lte: z.string().exactOptional(),
        termination_date__lt: z.string().exactOptional(),
        termination_date__gte: z.string().exactOptional(),
        termination_date__gt: z.string().exactOptional(),
        commit_rate__n: z.string().exactOptional(),
        commit_rate__lte: z.string().exactOptional(),
        commit_rate__lt: z.string().exactOptional(),
        commit_rate__gte: z.string().exactOptional(),
        commit_rate__gt: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        provider_id__n: z.string().exactOptional(),
        provider__n: z.string().exactOptional(),
        provider_network_id__n: z.string().exactOptional(),
        type_id__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(CircuitSchema),
      }),
    ),
  postCircuitsCircuits: oc
    .route({ method: 'POST', path: '/circuits/circuits/', tags: ['circuits'], successStatus: 201 })
    .input(WritableCircuitSchema)
    .output(CircuitSchema),
  putCircuitsCircuits: oc
    .route({ method: 'PUT', path: '/circuits/circuits/', tags: ['circuits'] })
    .input(WritableCircuitSchema)
    .output(CircuitSchema),
  deleteCircuitsCircuits: oc.route({
    method: 'DELETE',
    path: '/circuits/circuits/',
    tags: ['circuits'],
    successStatus: 204,
  }),
  patchCircuitsCircuits: oc
    .route({ method: 'PATCH', path: '/circuits/circuits/', tags: ['circuits'] })
    .input(WritableCircuitSchema)
    .output(CircuitSchema),
  getCircuitsCircuitsId: oc
    .route({ method: 'GET', path: '/circuits/circuits/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(CircuitSchema),
  putCircuitsCircuitsId: oc
    .route({ method: 'PUT', path: '/circuits/circuits/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cid: z.string().min(1).max(100),
        comments: z.string().exactOptional(),
        commit_rate: z.int().min(0).max(2147483647).nullable().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        install_date: z.iso.date().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        provider: z.int(),
        status: z
          .enum([
            'planned',
            'provisioning',
            'active',
            'offline',
            'deprovisioning',
            'decommissioned',
          ])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        termination_a: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        termination_date: z.iso.date().nullable().exactOptional(),
        termination_z: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        type: z.int(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(CircuitSchema),
  deleteCircuitsCircuitsId: oc
    .route({
      method: 'DELETE',
      path: '/circuits/circuits/{id}/',
      tags: ['circuits'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchCircuitsCircuitsId: oc
    .route({ method: 'PATCH', path: '/circuits/circuits/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cid: z.string().min(1).max(100),
        comments: z.string().exactOptional(),
        commit_rate: z.int().min(0).max(2147483647).nullable().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        install_date: z.iso.date().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        provider: z.int(),
        status: z
          .enum([
            'planned',
            'provisioning',
            'active',
            'offline',
            'deprovisioning',
            'decommissioned',
          ])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        termination_a: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        termination_date: z.iso.date().nullable().exactOptional(),
        termination_z: z.int().nullable().meta({ readOnly: true }).exactOptional(),
        type: z.int(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(CircuitSchema),
  getCircuitsProviderNetworks: oc
    .route({ method: 'GET', path: '/circuits/provider-networks/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        service_id: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        provider_id: z.string().exactOptional(),
        provider: z.string().exactOptional(),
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
        service_id__n: z.string().exactOptional(),
        service_id__ic: z.string().exactOptional(),
        service_id__nic: z.string().exactOptional(),
        service_id__iew: z.string().exactOptional(),
        service_id__niew: z.string().exactOptional(),
        service_id__isw: z.string().exactOptional(),
        service_id__nisw: z.string().exactOptional(),
        service_id__ie: z.string().exactOptional(),
        service_id__nie: z.string().exactOptional(),
        service_id__empty: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        provider_id__n: z.string().exactOptional(),
        provider__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ProviderNetworkSchema),
      }),
    ),
  postCircuitsProviderNetworks: oc
    .route({
      method: 'POST',
      path: '/circuits/provider-networks/',
      tags: ['circuits'],
      successStatus: 201,
    })
    .input(WritableProviderNetworkSchema)
    .output(ProviderNetworkSchema),
  putCircuitsProviderNetworks: oc
    .route({ method: 'PUT', path: '/circuits/provider-networks/', tags: ['circuits'] })
    .input(WritableProviderNetworkSchema)
    .output(ProviderNetworkSchema),
  deleteCircuitsProviderNetworks: oc.route({
    method: 'DELETE',
    path: '/circuits/provider-networks/',
    tags: ['circuits'],
    successStatus: 204,
  }),
  patchCircuitsProviderNetworks: oc
    .route({ method: 'PATCH', path: '/circuits/provider-networks/', tags: ['circuits'] })
    .input(WritableProviderNetworkSchema)
    .output(ProviderNetworkSchema),
  getCircuitsProviderNetworksId: oc
    .route({ method: 'GET', path: '/circuits/provider-networks/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ProviderNetworkSchema),
  putCircuitsProviderNetworksId: oc
    .route({ method: 'PUT', path: '/circuits/provider-networks/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        provider: z.int(),
        service_id: z.string().max(100).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ProviderNetworkSchema),
  deleteCircuitsProviderNetworksId: oc
    .route({
      method: 'DELETE',
      path: '/circuits/provider-networks/{id}/',
      tags: ['circuits'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchCircuitsProviderNetworksId: oc
    .route({ method: 'PATCH', path: '/circuits/provider-networks/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        provider: z.int(),
        service_id: z.string().max(100).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ProviderNetworkSchema),
  getCircuitsProviders: oc
    .route({ method: 'GET', path: '/circuits/providers/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        account: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        asn_id: z.string().exactOptional(),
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
        account__n: z.string().exactOptional(),
        account__ic: z.string().exactOptional(),
        account__nic: z.string().exactOptional(),
        account__iew: z.string().exactOptional(),
        account__niew: z.string().exactOptional(),
        account__isw: z.string().exactOptional(),
        account__nisw: z.string().exactOptional(),
        account__ie: z.string().exactOptional(),
        account__nie: z.string().exactOptional(),
        account__empty: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        asn_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ProviderSchema),
      }),
    ),
  postCircuitsProviders: oc
    .route({ method: 'POST', path: '/circuits/providers/', tags: ['circuits'], successStatus: 201 })
    .input(WritableProviderSchema)
    .output(ProviderSchema),
  putCircuitsProviders: oc
    .route({ method: 'PUT', path: '/circuits/providers/', tags: ['circuits'] })
    .input(WritableProviderSchema)
    .output(ProviderSchema),
  deleteCircuitsProviders: oc.route({
    method: 'DELETE',
    path: '/circuits/providers/',
    tags: ['circuits'],
    successStatus: 204,
  }),
  patchCircuitsProviders: oc
    .route({ method: 'PATCH', path: '/circuits/providers/', tags: ['circuits'] })
    .input(WritableProviderSchema)
    .output(ProviderSchema),
  getCircuitsProvidersId: oc
    .route({ method: 'GET', path: '/circuits/providers/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ProviderSchema),
  putCircuitsProvidersId: oc
    .route({ method: 'PUT', path: '/circuits/providers/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        account: z.string().max(30).exactOptional(),
        asns: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ProviderSchema),
  deleteCircuitsProvidersId: oc
    .route({
      method: 'DELETE',
      path: '/circuits/providers/{id}/',
      tags: ['circuits'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchCircuitsProvidersId: oc
    .route({ method: 'PATCH', path: '/circuits/providers/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        account: z.string().max(30).exactOptional(),
        asns: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ProviderSchema),
  getDcimCableTerminations: oc
    .route({ method: 'GET', path: '/dcim/cable-terminations/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        cable: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        termination_type: z.string().exactOptional(),
        termination_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        cable__n: z.string().exactOptional(),
        cable_end__n: z.string().exactOptional(),
        termination_type__n: z.string().exactOptional(),
        termination_id__n: z.string().exactOptional(),
        termination_id__lte: z.string().exactOptional(),
        termination_id__lt: z.string().exactOptional(),
        termination_id__gte: z.string().exactOptional(),
        termination_id__gt: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(CableTerminationSchema),
      }),
    ),
  postDcimCableTerminations: oc
    .route({
      method: 'POST',
      path: '/dcim/cable-terminations/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(CableTerminationSchema)
    .output(CableTerminationSchema),
  putDcimCableTerminations: oc
    .route({ method: 'PUT', path: '/dcim/cable-terminations/', tags: ['dcim'] })
    .input(CableTerminationSchema)
    .output(CableTerminationSchema),
  deleteDcimCableTerminations: oc.route({
    method: 'DELETE',
    path: '/dcim/cable-terminations/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimCableTerminations: oc
    .route({ method: 'PATCH', path: '/dcim/cable-terminations/', tags: ['dcim'] })
    .input(CableTerminationSchema)
    .output(CableTerminationSchema),
  getDcimCableTerminationsId: oc
    .route({ method: 'GET', path: '/dcim/cable-terminations/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(CableTerminationSchema),
  putDcimCableTerminationsId: oc
    .route({ method: 'PUT', path: '/dcim/cable-terminations/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cable: z.int(),
        cable_end: z.enum(['A', 'B']),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        termination: z.object({}).meta({ readOnly: true }).exactOptional(),
        termination_id: z.int().min(0).max(9223372036854776000),
        termination_type: z.string(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(CableTerminationSchema),
  deleteDcimCableTerminationsId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/cable-terminations/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimCableTerminationsId: oc
    .route({ method: 'PATCH', path: '/dcim/cable-terminations/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cable: z.int(),
        cable_end: z.enum(['A', 'B']),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        termination: z.object({}).meta({ readOnly: true }).exactOptional(),
        termination_id: z.int().min(0).max(9223372036854776000),
        termination_type: z.string(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(CableTerminationSchema),
  getDcimCables: oc
    .route({ method: 'GET', path: '/dcim/cables/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        label: z.string().exactOptional(),
        length: z.string().exactOptional(),
        length_unit: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        termination_a_type: z.string().exactOptional(),
        termination_a_id: z.string().exactOptional(),
        termination_b_type: z.string().exactOptional(),
        termination_b_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        status: z.string().exactOptional(),
        color: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        length__n: z.string().exactOptional(),
        length__lte: z.string().exactOptional(),
        length__lt: z.string().exactOptional(),
        length__gte: z.string().exactOptional(),
        length__gt: z.string().exactOptional(),
        length_unit__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        termination_a_type__n: z.string().exactOptional(),
        termination_a_id__n: z.string().exactOptional(),
        termination_a_id__lte: z.string().exactOptional(),
        termination_a_id__lt: z.string().exactOptional(),
        termination_a_id__gte: z.string().exactOptional(),
        termination_a_id__gt: z.string().exactOptional(),
        termination_b_type__n: z.string().exactOptional(),
        termination_b_id__n: z.string().exactOptional(),
        termination_b_id__lte: z.string().exactOptional(),
        termination_b_id__lt: z.string().exactOptional(),
        termination_b_id__gte: z.string().exactOptional(),
        termination_b_id__gt: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(CableSchema),
      }),
    ),
  postDcimCables: oc
    .route({ method: 'POST', path: '/dcim/cables/', tags: ['dcim'], successStatus: 201 })
    .input(WritableCableSchema)
    .output(CableSchema),
  putDcimCables: oc
    .route({ method: 'PUT', path: '/dcim/cables/', tags: ['dcim'] })
    .input(WritableCableSchema)
    .output(CableSchema),
  deleteDcimCables: oc.route({
    method: 'DELETE',
    path: '/dcim/cables/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimCables: oc
    .route({ method: 'PATCH', path: '/dcim/cables/', tags: ['dcim'] })
    .input(WritableCableSchema)
    .output(CableSchema),
  getDcimCablesId: oc
    .route({ method: 'GET', path: '/dcim/cables/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(CableSchema),
  putDcimCablesId: oc
    .route({ method: 'PUT', path: '/dcim/cables/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        a_terminations: z.array(GenericObjectSchema).exactOptional(),
        b_terminations: z.array(GenericObjectSchema).exactOptional(),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(100).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        length: z.number().nullable().exactOptional(),
        length_unit: z.enum(['km', 'm', 'cm', 'mi', 'ft', 'in']).exactOptional(),
        status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z
          .enum([
            'cat3',
            'cat5',
            'cat5e',
            'cat6',
            'cat6a',
            'cat7',
            'cat7a',
            'cat8',
            'dac-active',
            'dac-passive',
            'mrj21-trunk',
            'coaxial',
            'mmf',
            'mmf-om1',
            'mmf-om2',
            'mmf-om3',
            'mmf-om4',
            'mmf-om5',
            'smf',
            'smf-os1',
            'smf-os2',
            'aoc',
            'power',
          ])
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(CableSchema),
  deleteDcimCablesId: oc
    .route({ method: 'DELETE', path: '/dcim/cables/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimCablesId: oc
    .route({ method: 'PATCH', path: '/dcim/cables/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        a_terminations: z.array(GenericObjectSchema).exactOptional(),
        b_terminations: z.array(GenericObjectSchema).exactOptional(),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(100).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        length: z.number().nullable().exactOptional(),
        length_unit: z.enum(['km', 'm', 'cm', 'mi', 'ft', 'in']).exactOptional(),
        status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z
          .enum([
            'cat3',
            'cat5',
            'cat5e',
            'cat6',
            'cat6a',
            'cat7',
            'cat7a',
            'cat8',
            'dac-active',
            'dac-passive',
            'mrj21-trunk',
            'coaxial',
            'mmf',
            'mmf-om1',
            'mmf-om2',
            'mmf-om3',
            'mmf-om4',
            'mmf-om5',
            'smf',
            'smf-os1',
            'smf-os2',
            'aoc',
            'power',
          ])
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(CableSchema),
  getDcimConnectedDevice: oc
    .route({
      method: 'GET',
      path: '/dcim/connected-device/',
      tags: ['dcim'],
      description:
        'This endpoint allows a user to determine what device (if any) is connected to a given peer device and peer\ninterface. This is useful in a situation where a device boots with no configuration, but can detect its neighbors\nvia a protocol such as LLDP. Two query parameters must be included in the request:\n\n* `peer_device`: The name of the peer device\n* `peer_interface`: The name of the peer interface',
    })
    .input(z.object({ peer_device: z.string(), peer_interface: z.string() }))
    .output(DeviceSchema),
  getDcimConsolePortTemplates: oc
    .route({ method: 'GET', path: '/dcim/console-port-templates/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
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
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ConsolePortTemplateSchema),
      }),
    ),
  postDcimConsolePortTemplates: oc
    .route({
      method: 'POST',
      path: '/dcim/console-port-templates/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(WritableConsolePortTemplateSchema)
    .output(ConsolePortTemplateSchema),
  putDcimConsolePortTemplates: oc
    .route({ method: 'PUT', path: '/dcim/console-port-templates/', tags: ['dcim'] })
    .input(WritableConsolePortTemplateSchema)
    .output(ConsolePortTemplateSchema),
  deleteDcimConsolePortTemplates: oc.route({
    method: 'DELETE',
    path: '/dcim/console-port-templates/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimConsolePortTemplates: oc
    .route({ method: 'PATCH', path: '/dcim/console-port-templates/', tags: ['dcim'] })
    .input(WritableConsolePortTemplateSchema)
    .output(ConsolePortTemplateSchema),
  getDcimConsolePortTemplatesId: oc
    .route({ method: 'GET', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ConsolePortTemplateSchema),
  putDcimConsolePortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'mini-din-8',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'other',
          ])
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ConsolePortTemplateSchema),
  deleteDcimConsolePortTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/console-port-templates/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimConsolePortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'mini-din-8',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'other',
          ])
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ConsolePortTemplateSchema),
  getDcimConsolePorts: oc
    .route({ method: 'GET', path: '/dcim/console-ports/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        connected: z.string().exactOptional(),
        type: z.string().exactOptional(),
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
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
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
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ConsolePortSchema),
      }),
    ),
  postDcimConsolePorts: oc
    .route({ method: 'POST', path: '/dcim/console-ports/', tags: ['dcim'], successStatus: 201 })
    .input(WritableConsolePortSchema)
    .output(ConsolePortSchema),
  putDcimConsolePorts: oc
    .route({ method: 'PUT', path: '/dcim/console-ports/', tags: ['dcim'] })
    .input(WritableConsolePortSchema)
    .output(ConsolePortSchema),
  deleteDcimConsolePorts: oc.route({
    method: 'DELETE',
    path: '/dcim/console-ports/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimConsolePorts: oc
    .route({ method: 'PATCH', path: '/dcim/console-ports/', tags: ['dcim'] })
    .input(WritableConsolePortSchema)
    .output(ConsolePortSchema),
  getDcimConsolePortsId: oc
    .route({ method: 'GET', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ConsolePortSchema),
  putDcimConsolePortsId: oc
    .route({ method: 'PUT', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        connected_endpoints: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
        connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        module: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        speed: z
          .union([
            z.literal(1200),
            z.literal(2400),
            z.literal(4800),
            z.literal(9600),
            z.literal(19200),
            z.literal(38400),
            z.literal(57600),
            z.literal(115200),
          ])
          .nullable()
          .meta({ description: 'Port speed in bits per second' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'mini-din-8',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'other',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ConsolePortSchema),
  deleteDcimConsolePortsId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/console-ports/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimConsolePortsId: oc
    .route({ method: 'PATCH', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        connected_endpoints: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
        connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        module: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        speed: z
          .union([
            z.literal(1200),
            z.literal(2400),
            z.literal(4800),
            z.literal(9600),
            z.literal(19200),
            z.literal(38400),
            z.literal(57600),
            z.literal(115200),
          ])
          .nullable()
          .meta({ description: 'Port speed in bits per second' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'mini-din-8',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'other',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ConsolePortSchema),
  getDcimConsolePortsIdTrace: oc
    .route({
      method: 'GET',
      path: '/dcim/console-ports/{id}/trace/',
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ConsolePortSchema),
  getDcimConsoleServerPortTemplates: oc
    .route({ method: 'GET', path: '/dcim/console-server-port-templates/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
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
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ConsoleServerPortTemplateSchema),
      }),
    ),
  postDcimConsoleServerPortTemplates: oc
    .route({
      method: 'POST',
      path: '/dcim/console-server-port-templates/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(WritableConsoleServerPortTemplateSchema)
    .output(ConsoleServerPortTemplateSchema),
  putDcimConsoleServerPortTemplates: oc
    .route({ method: 'PUT', path: '/dcim/console-server-port-templates/', tags: ['dcim'] })
    .input(WritableConsoleServerPortTemplateSchema)
    .output(ConsoleServerPortTemplateSchema),
  deleteDcimConsoleServerPortTemplates: oc.route({
    method: 'DELETE',
    path: '/dcim/console-server-port-templates/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimConsoleServerPortTemplates: oc
    .route({ method: 'PATCH', path: '/dcim/console-server-port-templates/', tags: ['dcim'] })
    .input(WritableConsoleServerPortTemplateSchema)
    .output(ConsoleServerPortTemplateSchema),
  getDcimConsoleServerPortTemplatesId: oc
    .route({ method: 'GET', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ConsoleServerPortTemplateSchema),
  putDcimConsoleServerPortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'mini-din-8',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'other',
          ])
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ConsoleServerPortTemplateSchema),
  deleteDcimConsoleServerPortTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/console-server-port-templates/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimConsoleServerPortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'mini-din-8',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'other',
          ])
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ConsoleServerPortTemplateSchema),
  getDcimConsoleServerPorts: oc
    .route({ method: 'GET', path: '/dcim/console-server-ports/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        connected: z.string().exactOptional(),
        type: z.string().exactOptional(),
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
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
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
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ConsoleServerPortSchema),
      }),
    ),
  postDcimConsoleServerPorts: oc
    .route({
      method: 'POST',
      path: '/dcim/console-server-ports/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(WritableConsoleServerPortSchema)
    .output(ConsoleServerPortSchema),
  putDcimConsoleServerPorts: oc
    .route({ method: 'PUT', path: '/dcim/console-server-ports/', tags: ['dcim'] })
    .input(WritableConsoleServerPortSchema)
    .output(ConsoleServerPortSchema),
  deleteDcimConsoleServerPorts: oc.route({
    method: 'DELETE',
    path: '/dcim/console-server-ports/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimConsoleServerPorts: oc
    .route({ method: 'PATCH', path: '/dcim/console-server-ports/', tags: ['dcim'] })
    .input(WritableConsoleServerPortSchema)
    .output(ConsoleServerPortSchema),
  getDcimConsoleServerPortsId: oc
    .route({ method: 'GET', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ConsoleServerPortSchema),
  putDcimConsoleServerPortsId: oc
    .route({ method: 'PUT', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        connected_endpoints: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
        connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        module: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        speed: z
          .union([
            z.literal(1200),
            z.literal(2400),
            z.literal(4800),
            z.literal(9600),
            z.literal(19200),
            z.literal(38400),
            z.literal(57600),
            z.literal(115200),
          ])
          .nullable()
          .meta({ description: 'Port speed in bits per second' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'mini-din-8',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'other',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ConsoleServerPortSchema),
  deleteDcimConsoleServerPortsId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/console-server-ports/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimConsoleServerPortsId: oc
    .route({ method: 'PATCH', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        connected_endpoints: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
        connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        module: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        speed: z
          .union([
            z.literal(1200),
            z.literal(2400),
            z.literal(4800),
            z.literal(9600),
            z.literal(19200),
            z.literal(38400),
            z.literal(57600),
            z.literal(115200),
          ])
          .nullable()
          .meta({ description: 'Port speed in bits per second' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z
          .enum([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'mini-din-8',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'other',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ConsoleServerPortSchema),
  getDcimConsoleServerPortsIdTrace: oc
    .route({
      method: 'GET',
      path: '/dcim/console-server-ports/{id}/trace/',
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ConsoleServerPortSchema),
  getDcimDeviceBayTemplates: oc
    .route({ method: 'GET', path: '/dcim/device-bay-templates/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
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
        devicetype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(DeviceBayTemplateSchema),
      }),
    ),
  postDcimDeviceBayTemplates: oc
    .route({
      method: 'POST',
      path: '/dcim/device-bay-templates/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(WritableDeviceBayTemplateSchema)
    .output(DeviceBayTemplateSchema),
  putDcimDeviceBayTemplates: oc
    .route({ method: 'PUT', path: '/dcim/device-bay-templates/', tags: ['dcim'] })
    .input(WritableDeviceBayTemplateSchema)
    .output(DeviceBayTemplateSchema),
  deleteDcimDeviceBayTemplates: oc.route({
    method: 'DELETE',
    path: '/dcim/device-bay-templates/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimDeviceBayTemplates: oc
    .route({ method: 'PATCH', path: '/dcim/device-bay-templates/', tags: ['dcim'] })
    .input(WritableDeviceBayTemplateSchema)
    .output(DeviceBayTemplateSchema),
  getDcimDeviceBayTemplatesId: oc
    .route({ method: 'GET', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(DeviceBayTemplateSchema),
  putDcimDeviceBayTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(DeviceBayTemplateSchema),
  deleteDcimDeviceBayTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/device-bay-templates/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimDeviceBayTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(DeviceBayTemplateSchema),
  getDcimDeviceBays: oc
    .route({ method: 'GET', path: '/dcim/device-bays/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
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
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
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
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(DeviceBaySchema),
      }),
    ),
  postDcimDeviceBays: oc
    .route({ method: 'POST', path: '/dcim/device-bays/', tags: ['dcim'], successStatus: 201 })
    .input(WritableDeviceBaySchema)
    .output(DeviceBaySchema),
  putDcimDeviceBays: oc
    .route({ method: 'PUT', path: '/dcim/device-bays/', tags: ['dcim'] })
    .input(WritableDeviceBaySchema)
    .output(DeviceBaySchema),
  deleteDcimDeviceBays: oc.route({
    method: 'DELETE',
    path: '/dcim/device-bays/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimDeviceBays: oc
    .route({ method: 'PATCH', path: '/dcim/device-bays/', tags: ['dcim'] })
    .input(WritableDeviceBaySchema)
    .output(DeviceBaySchema),
  getDcimDeviceBaysId: oc
    .route({ method: 'GET', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(DeviceBaySchema),
  putDcimDeviceBaysId: oc
    .route({ method: 'PUT', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        installed_device: z.int().nullable().exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(64),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(DeviceBaySchema),
  deleteDcimDeviceBaysId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/device-bays/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimDeviceBaysId: oc
    .route({ method: 'PATCH', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        installed_device: z.int().nullable().exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(64),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(DeviceBaySchema),
  getDcimDeviceRoles: oc
    .route({ method: 'GET', path: '/dcim/device-roles/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        color: z.string().exactOptional(),
        vm_role: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(DeviceRoleSchema),
      }),
    ),
  postDcimDeviceRoles: oc
    .route({ method: 'POST', path: '/dcim/device-roles/', tags: ['dcim'], successStatus: 201 })
    .input(DeviceRoleSchema)
    .output(DeviceRoleSchema),
  putDcimDeviceRoles: oc
    .route({ method: 'PUT', path: '/dcim/device-roles/', tags: ['dcim'] })
    .input(DeviceRoleSchema)
    .output(DeviceRoleSchema),
  deleteDcimDeviceRoles: oc.route({
    method: 'DELETE',
    path: '/dcim/device-roles/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimDeviceRoles: oc
    .route({ method: 'PATCH', path: '/dcim/device-roles/', tags: ['dcim'] })
    .input(DeviceRoleSchema)
    .output(DeviceRoleSchema),
  getDcimDeviceRolesId: oc
    .route({ method: 'GET', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(DeviceRoleSchema),
  putDcimDeviceRolesId: oc
    .route({ method: 'PUT', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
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
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vm_role: z
          .boolean()
          .meta({ description: 'Virtual machines may be assigned to this role' })
          .exactOptional(),
      }),
    )
    .output(DeviceRoleSchema),
  deleteDcimDeviceRolesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/device-roles/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimDeviceRolesId: oc
    .route({ method: 'PATCH', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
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
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vm_role: z
          .boolean()
          .meta({ description: 'Virtual machines may be assigned to this role' })
          .exactOptional(),
      }),
    )
    .output(DeviceRoleSchema),
  getDcimDeviceTypes: oc
    .route({ method: 'GET', path: '/dcim/device-types/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        part_number: z.string().exactOptional(),
        u_height: z.string().exactOptional(),
        is_full_depth: z.string().exactOptional(),
        subdevice_role: z.string().exactOptional(),
        airflow: z.string().exactOptional(),
        weight: z.string().exactOptional(),
        weight_unit: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        has_front_image: z.string().exactOptional(),
        has_rear_image: z.string().exactOptional(),
        console_ports: z.string().exactOptional(),
        console_server_ports: z.string().exactOptional(),
        power_ports: z.string().exactOptional(),
        power_outlets: z.string().exactOptional(),
        interfaces: z.string().exactOptional(),
        pass_through_ports: z.string().exactOptional(),
        module_bays: z.string().exactOptional(),
        device_bays: z.string().exactOptional(),
        inventory_items: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        model__n: z.string().exactOptional(),
        model__ic: z.string().exactOptional(),
        model__nic: z.string().exactOptional(),
        model__iew: z.string().exactOptional(),
        model__niew: z.string().exactOptional(),
        model__isw: z.string().exactOptional(),
        model__nisw: z.string().exactOptional(),
        model__ie: z.string().exactOptional(),
        model__nie: z.string().exactOptional(),
        model__empty: z.string().exactOptional(),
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
        part_number__n: z.string().exactOptional(),
        part_number__ic: z.string().exactOptional(),
        part_number__nic: z.string().exactOptional(),
        part_number__iew: z.string().exactOptional(),
        part_number__niew: z.string().exactOptional(),
        part_number__isw: z.string().exactOptional(),
        part_number__nisw: z.string().exactOptional(),
        part_number__ie: z.string().exactOptional(),
        part_number__nie: z.string().exactOptional(),
        part_number__empty: z.string().exactOptional(),
        u_height__n: z.string().exactOptional(),
        u_height__lte: z.string().exactOptional(),
        u_height__lt: z.string().exactOptional(),
        u_height__gte: z.string().exactOptional(),
        u_height__gt: z.string().exactOptional(),
        subdevice_role__n: z.string().exactOptional(),
        airflow__n: z.string().exactOptional(),
        weight__n: z.string().exactOptional(),
        weight__lte: z.string().exactOptional(),
        weight__lt: z.string().exactOptional(),
        weight__gte: z.string().exactOptional(),
        weight__gt: z.string().exactOptional(),
        weight_unit__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(DeviceTypeSchema),
      }),
    ),
  postDcimDeviceTypes: oc
    .route({ method: 'POST', path: '/dcim/device-types/', tags: ['dcim'], successStatus: 201 })
    .input(WritableDeviceTypeSchema)
    .output(DeviceTypeSchema),
  putDcimDeviceTypes: oc
    .route({ method: 'PUT', path: '/dcim/device-types/', tags: ['dcim'] })
    .input(WritableDeviceTypeSchema)
    .output(DeviceTypeSchema),
  deleteDcimDeviceTypes: oc.route({
    method: 'DELETE',
    path: '/dcim/device-types/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimDeviceTypes: oc
    .route({ method: 'PATCH', path: '/dcim/device-types/', tags: ['dcim'] })
    .input(WritableDeviceTypeSchema)
    .output(DeviceTypeSchema),
  getDcimDeviceTypesId: oc
    .route({ method: 'GET', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(DeviceTypeSchema),
  putDcimDeviceTypesId: oc
    .route({ method: 'PUT', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        airflow: z
          .enum([
            'front-to-rear',
            'rear-to-front',
            'left-to-right',
            'right-to-left',
            'side-to-rear',
            'passive',
            'mixed',
          ])
          .exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        front_image: z.url().meta({ readOnly: true }).exactOptional(),
        is_full_depth: z
          .boolean()
          .meta({ description: 'Device consumes both front and rear rack faces' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        manufacturer: z.int(),
        model: z.string().min(1).max(100),
        part_number: z
          .string()
          .max(50)
          .meta({ description: 'Discrete part number (optional)' })
          .exactOptional(),
        rear_image: z.url().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        subdevice_role: z
          .enum(['parent', 'child'])
          .meta({
            description:
              'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
          })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        u_height: z.number().min(0).default(1).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        weight: z.number().nullable().exactOptional(),
        weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
      }),
    )
    .output(DeviceTypeSchema),
  deleteDcimDeviceTypesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/device-types/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimDeviceTypesId: oc
    .route({ method: 'PATCH', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        airflow: z
          .enum([
            'front-to-rear',
            'rear-to-front',
            'left-to-right',
            'right-to-left',
            'side-to-rear',
            'passive',
            'mixed',
          ])
          .exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        front_image: z.url().meta({ readOnly: true }).exactOptional(),
        is_full_depth: z
          .boolean()
          .meta({ description: 'Device consumes both front and rear rack faces' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        manufacturer: z.int(),
        model: z.string().min(1).max(100),
        part_number: z
          .string()
          .max(50)
          .meta({ description: 'Discrete part number (optional)' })
          .exactOptional(),
        rear_image: z.url().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        subdevice_role: z
          .enum(['parent', 'child'])
          .meta({
            description:
              'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
          })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        u_height: z.number().min(0).default(1).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        weight: z.number().nullable().exactOptional(),
        weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
      }),
    )
    .output(DeviceTypeSchema),
  getDcimDevices: oc
    .route({ method: 'GET', path: '/dcim/devices/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        face: z.string().exactOptional(),
        position: z.string().exactOptional(),
        airflow: z.string().exactOptional(),
        vc_position: z.string().exactOptional(),
        vc_priority: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        local_context_data: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        device_type: z.string().exactOptional(),
        device_type_id: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        parent_device_id: z.string().exactOptional(),
        platform_id: z.string().exactOptional(),
        platform: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        cluster_id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        name: z.string().exactOptional(),
        status: z.string().exactOptional(),
        is_full_depth: z.string().exactOptional(),
        mac_address: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        has_primary_ip: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis_member: z.string().exactOptional(),
        console_ports: z.string().exactOptional(),
        console_server_ports: z.string().exactOptional(),
        power_ports: z.string().exactOptional(),
        power_outlets: z.string().exactOptional(),
        interfaces: z.string().exactOptional(),
        pass_through_ports: z.string().exactOptional(),
        module_bays: z.string().exactOptional(),
        device_bays: z.string().exactOptional(),
        primary_ip4_id: z.string().exactOptional(),
        primary_ip6_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        asset_tag__empty: z.string().exactOptional(),
        face__n: z.string().exactOptional(),
        position__n: z.string().exactOptional(),
        position__lte: z.string().exactOptional(),
        position__lt: z.string().exactOptional(),
        position__gte: z.string().exactOptional(),
        position__gt: z.string().exactOptional(),
        airflow__n: z.string().exactOptional(),
        vc_position__n: z.string().exactOptional(),
        vc_position__lte: z.string().exactOptional(),
        vc_position__lt: z.string().exactOptional(),
        vc_position__gte: z.string().exactOptional(),
        vc_position__gt: z.string().exactOptional(),
        vc_priority__n: z.string().exactOptional(),
        vc_priority__lte: z.string().exactOptional(),
        vc_priority__lt: z.string().exactOptional(),
        vc_priority__gte: z.string().exactOptional(),
        vc_priority__gt: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        device_type__n: z.string().exactOptional(),
        device_type_id__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        parent_device_id__n: z.string().exactOptional(),
        platform_id__n: z.string().exactOptional(),
        platform__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        cluster_id__n: z.string().exactOptional(),
        model__n: z.string().exactOptional(),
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
        status__n: z.string().exactOptional(),
        mac_address__n: z.string().exactOptional(),
        mac_address__ic: z.string().exactOptional(),
        mac_address__nic: z.string().exactOptional(),
        mac_address__iew: z.string().exactOptional(),
        mac_address__niew: z.string().exactOptional(),
        mac_address__isw: z.string().exactOptional(),
        mac_address__nisw: z.string().exactOptional(),
        mac_address__ie: z.string().exactOptional(),
        mac_address__nie: z.string().exactOptional(),
        serial__n: z.string().exactOptional(),
        serial__ic: z.string().exactOptional(),
        serial__nic: z.string().exactOptional(),
        serial__iew: z.string().exactOptional(),
        serial__niew: z.string().exactOptional(),
        serial__isw: z.string().exactOptional(),
        serial__nisw: z.string().exactOptional(),
        serial__ie: z.string().exactOptional(),
        serial__nie: z.string().exactOptional(),
        serial__empty: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        primary_ip4_id__n: z.string().exactOptional(),
        primary_ip6_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(DeviceWithConfigContextSchema),
      }),
    ),
  postDcimDevices: oc
    .route({ method: 'POST', path: '/dcim/devices/', tags: ['dcim'], successStatus: 201 })
    .input(WritableDeviceWithConfigContextSchema)
    .output(DeviceWithConfigContextSchema),
  putDcimDevices: oc
    .route({ method: 'PUT', path: '/dcim/devices/', tags: ['dcim'] })
    .input(WritableDeviceWithConfigContextSchema)
    .output(DeviceWithConfigContextSchema),
  deleteDcimDevices: oc.route({
    method: 'DELETE',
    path: '/dcim/devices/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimDevices: oc
    .route({ method: 'PATCH', path: '/dcim/devices/', tags: ['dcim'] })
    .input(WritableDeviceWithConfigContextSchema)
    .output(DeviceWithConfigContextSchema),
  getDcimDevicesId: oc
    .route({ method: 'GET', path: '/dcim/devices/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(DeviceWithConfigContextSchema),
  putDcimDevicesId: oc
    .route({ method: 'PUT', path: '/dcim/devices/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        airflow: z
          .enum([
            'front-to-rear',
            'rear-to-front',
            'left-to-right',
            'right-to-left',
            'side-to-rear',
            'passive',
            'mixed',
          ])
          .exactOptional(),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this device' })
          .exactOptional(),
        cluster: z.int().nullable().exactOptional(),
        comments: z.string().exactOptional(),
        config_context: z.object({}).meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_role: z.int(),
        device_type: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        face: z.enum(['front', 'rear']).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        local_context_data: z.object({}).nullable().exactOptional(),
        location: z.int().nullable().exactOptional(),
        name: z.string().max(64).nullable().exactOptional(),
        parent_device: NestedDeviceSchema.exactOptional(),
        platform: z.int().nullable().exactOptional(),
        position: z.number().min(0.5).nullable().exactOptional(),
        primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
        primary_ip4: z.int().nullable().exactOptional(),
        primary_ip6: z.int().nullable().exactOptional(),
        rack: z.int().nullable().exactOptional(),
        serial: z.string().max(50).exactOptional(),
        site: z.int(),
        status: z
          .enum([
            'offline',
            'active',
            'planned',
            'staged',
            'failed',
            'inventory',
            'decommissioning',
          ])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vc_position: z.int().min(0).max(255).nullable().exactOptional(),
        vc_priority: z.int().min(0).max(255).nullable().exactOptional(),
        virtual_chassis: z.int().nullable().exactOptional(),
      }),
    )
    .output(DeviceWithConfigContextSchema),
  deleteDcimDevicesId: oc
    .route({ method: 'DELETE', path: '/dcim/devices/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimDevicesId: oc
    .route({ method: 'PATCH', path: '/dcim/devices/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        airflow: z
          .enum([
            'front-to-rear',
            'rear-to-front',
            'left-to-right',
            'right-to-left',
            'side-to-rear',
            'passive',
            'mixed',
          ])
          .exactOptional(),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this device' })
          .exactOptional(),
        cluster: z.int().nullable().exactOptional(),
        comments: z.string().exactOptional(),
        config_context: z.object({}).meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_role: z.int(),
        device_type: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        face: z.enum(['front', 'rear']).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        local_context_data: z.object({}).nullable().exactOptional(),
        location: z.int().nullable().exactOptional(),
        name: z.string().max(64).nullable().exactOptional(),
        parent_device: NestedDeviceSchema.exactOptional(),
        platform: z.int().nullable().exactOptional(),
        position: z.number().min(0.5).nullable().exactOptional(),
        primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
        primary_ip4: z.int().nullable().exactOptional(),
        primary_ip6: z.int().nullable().exactOptional(),
        rack: z.int().nullable().exactOptional(),
        serial: z.string().max(50).exactOptional(),
        site: z.int(),
        status: z
          .enum([
            'offline',
            'active',
            'planned',
            'staged',
            'failed',
            'inventory',
            'decommissioning',
          ])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vc_position: z.int().min(0).max(255).nullable().exactOptional(),
        vc_priority: z.int().min(0).max(255).nullable().exactOptional(),
        virtual_chassis: z.int().nullable().exactOptional(),
      }),
    )
    .output(DeviceWithConfigContextSchema),
  getDcimDevicesIdNapalm: oc
    .route({
      method: 'GET',
      path: '/dcim/devices/{id}/napalm/',
      tags: ['dcim'],
      description: 'Execute a NAPALM method on a Device',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        method: z.string(),
      }),
    )
    .output(DeviceNAPALMSchema),
  getDcimFrontPortTemplates: oc
    .route({ method: 'GET', path: '/dcim/front-port-templates/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        color: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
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
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(FrontPortTemplateSchema),
      }),
    ),
  postDcimFrontPortTemplates: oc
    .route({
      method: 'POST',
      path: '/dcim/front-port-templates/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(WritableFrontPortTemplateSchema)
    .output(FrontPortTemplateSchema),
  putDcimFrontPortTemplates: oc
    .route({ method: 'PUT', path: '/dcim/front-port-templates/', tags: ['dcim'] })
    .input(WritableFrontPortTemplateSchema)
    .output(FrontPortTemplateSchema),
  deleteDcimFrontPortTemplates: oc.route({
    method: 'DELETE',
    path: '/dcim/front-port-templates/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimFrontPortTemplates: oc
    .route({ method: 'PATCH', path: '/dcim/front-port-templates/', tags: ['dcim'] })
    .input(WritableFrontPortTemplateSchema)
    .output(FrontPortTemplateSchema),
  getDcimFrontPortTemplatesId: oc
    .route({ method: 'GET', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(FrontPortTemplateSchema),
  putDcimFrontPortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        rear_port: z.int(),
        rear_port_position: z.int().min(1).max(1024).exactOptional(),
        type: z.enum([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(FrontPortTemplateSchema),
  deleteDcimFrontPortTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/front-port-templates/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimFrontPortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        rear_port: z.int(),
        rear_port_position: z.int().min(1).max(1024).exactOptional(),
        type: z.enum([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(FrontPortTemplateSchema),
  getDcimFrontPorts: oc
    .route({ method: 'GET', path: '/dcim/front-ports/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        type: z.string().exactOptional(),
        color: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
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
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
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
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(FrontPortSchema),
      }),
    ),
  postDcimFrontPorts: oc
    .route({ method: 'POST', path: '/dcim/front-ports/', tags: ['dcim'], successStatus: 201 })
    .input(WritableFrontPortSchema)
    .output(FrontPortSchema),
  putDcimFrontPorts: oc
    .route({ method: 'PUT', path: '/dcim/front-ports/', tags: ['dcim'] })
    .input(WritableFrontPortSchema)
    .output(FrontPortSchema),
  deleteDcimFrontPorts: oc.route({
    method: 'DELETE',
    path: '/dcim/front-ports/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimFrontPorts: oc
    .route({ method: 'PATCH', path: '/dcim/front-ports/', tags: ['dcim'] })
    .input(WritableFrontPortSchema)
    .output(FrontPortSchema),
  getDcimFrontPortsId: oc
    .route({ method: 'GET', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(FrontPortSchema),
  putDcimFrontPortsId: oc
    .route({ method: 'PUT', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        module: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        rear_port: z.int(),
        rear_port_position: z.int().min(1).max(1024).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z.enum([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(FrontPortSchema),
  deleteDcimFrontPortsId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/front-ports/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimFrontPortsId: oc
    .route({ method: 'PATCH', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        module: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        rear_port: z.int(),
        rear_port_position: z.int().min(1).max(1024).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z.enum([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(FrontPortSchema),
  getDcimFrontPortsIdPaths: oc
    .route({
      method: 'GET',
      path: '/dcim/front-ports/{id}/paths/',
      tags: ['dcim'],
      description: 'Return all CablePaths which traverse a given pass-through port.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(FrontPortSchema),
  getDcimInterfaceTemplates: oc
    .route({ method: 'GET', path: '/dcim/interface-templates/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        mgmt_only: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_type: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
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
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        poe_mode__n: z.string().exactOptional(),
        poe_type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(InterfaceTemplateSchema),
      }),
    ),
  postDcimInterfaceTemplates: oc
    .route({
      method: 'POST',
      path: '/dcim/interface-templates/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(WritableInterfaceTemplateSchema)
    .output(InterfaceTemplateSchema),
  putDcimInterfaceTemplates: oc
    .route({ method: 'PUT', path: '/dcim/interface-templates/', tags: ['dcim'] })
    .input(WritableInterfaceTemplateSchema)
    .output(InterfaceTemplateSchema),
  deleteDcimInterfaceTemplates: oc.route({
    method: 'DELETE',
    path: '/dcim/interface-templates/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimInterfaceTemplates: oc
    .route({ method: 'PATCH', path: '/dcim/interface-templates/', tags: ['dcim'] })
    .input(WritableInterfaceTemplateSchema)
    .output(InterfaceTemplateSchema),
  getDcimInterfaceTemplatesId: oc
    .route({ method: 'GET', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(InterfaceTemplateSchema),
  putDcimInterfaceTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        mgmt_only: z.boolean().exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        poe_mode: z.enum(['pd', 'pse']).exactOptional(),
        poe_type: z
          .enum([
            'type1-ieee802.3af',
            'type2-ieee802.3at',
            'type2-ieee802.3az',
            'type3-ieee802.3bt',
            'type4-ieee802.3bt',
            'passive-24v-2pair',
            'passive-24v-4pair',
            'passive-48v-2pair',
            'passive-48v-4pair',
          ])
          .exactOptional(),
        type: z.enum([
          'virtual',
          'bridge',
          'lag',
          '100base-fx',
          '100base-lfx',
          '100base-tx',
          '100base-t1',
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
          '50gbase-x-sfp56',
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
          '800gbase-x-qsfpdd',
          '800gbase-x-osfp',
          '1000base-kx',
          '10gbase-kr',
          '10gbase-kx4',
          '25gbase-kr',
          '40gbase-kr4',
          '50gbase-kr',
          '100gbase-kp4',
          '100gbase-kr2',
          '100gbase-kr4',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'ieee802.11ay',
          'ieee802.15.1',
          'other-wireless',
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
          '64gfc-qsfpp',
          '128gfc-qsfp28',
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
          'xdsl',
          'docsis',
          'gpon',
          'xg-pon',
          'xgs-pon',
          'ng-pon2',
          'epon',
          '10g-epon',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'cisco-stackwise-80',
          'cisco-stackwise-160',
          'cisco-stackwise-320',
          'cisco-stackwise-480',
          'cisco-stackwise-1t',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(InterfaceTemplateSchema),
  deleteDcimInterfaceTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/interface-templates/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimInterfaceTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        mgmt_only: z.boolean().exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        poe_mode: z.enum(['pd', 'pse']).exactOptional(),
        poe_type: z
          .enum([
            'type1-ieee802.3af',
            'type2-ieee802.3at',
            'type2-ieee802.3az',
            'type3-ieee802.3bt',
            'type4-ieee802.3bt',
            'passive-24v-2pair',
            'passive-24v-4pair',
            'passive-48v-2pair',
            'passive-48v-4pair',
          ])
          .exactOptional(),
        type: z.enum([
          'virtual',
          'bridge',
          'lag',
          '100base-fx',
          '100base-lfx',
          '100base-tx',
          '100base-t1',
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
          '50gbase-x-sfp56',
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
          '800gbase-x-qsfpdd',
          '800gbase-x-osfp',
          '1000base-kx',
          '10gbase-kr',
          '10gbase-kx4',
          '25gbase-kr',
          '40gbase-kr4',
          '50gbase-kr',
          '100gbase-kp4',
          '100gbase-kr2',
          '100gbase-kr4',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'ieee802.11ay',
          'ieee802.15.1',
          'other-wireless',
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
          '64gfc-qsfpp',
          '128gfc-qsfp28',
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
          'xdsl',
          'docsis',
          'gpon',
          'xg-pon',
          'xgs-pon',
          'ng-pon2',
          'epon',
          '10g-epon',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'cisco-stackwise-80',
          'cisco-stackwise-160',
          'cisco-stackwise-320',
          'cisco-stackwise-480',
          'cisco-stackwise-1t',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(InterfaceTemplateSchema),
  getDcimInterfaces: oc
    .route({ method: 'GET', path: '/dcim/interfaces/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        type: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        mtu: z.string().exactOptional(),
        mgmt_only: z.string().exactOptional(),
        poe_mode: z.string().exactOptional(),
        poe_type: z.string().exactOptional(),
        mode: z.string().exactOptional(),
        rf_role: z.string().exactOptional(),
        rf_channel: z.string().exactOptional(),
        rf_channel_frequency: z.string().exactOptional(),
        rf_channel_width: z.string().exactOptional(),
        tx_power: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        connected: z.string().exactOptional(),
        kind: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        bridge_id: z.string().exactOptional(),
        lag_id: z.string().exactOptional(),
        speed: z.string().exactOptional(),
        duplex: z.string().exactOptional(),
        mac_address: z.string().exactOptional(),
        wwn: z.string().exactOptional(),
        vlan_id: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        vrf_id: z.string().exactOptional(),
        vrf: z.string().exactOptional(),
        vdc_id: z.string().exactOptional(),
        vdc_identifier: z.string().exactOptional(),
        vdc: z.string().exactOptional(),
        l2vpn_id: z.string().exactOptional(),
        l2vpn: z.string().exactOptional(),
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
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        mtu__n: z.string().exactOptional(),
        mtu__lte: z.string().exactOptional(),
        mtu__lt: z.string().exactOptional(),
        mtu__gte: z.string().exactOptional(),
        mtu__gt: z.string().exactOptional(),
        poe_mode__n: z.string().exactOptional(),
        poe_type__n: z.string().exactOptional(),
        mode__n: z.string().exactOptional(),
        rf_role__n: z.string().exactOptional(),
        rf_channel__n: z.string().exactOptional(),
        rf_channel_frequency__n: z.string().exactOptional(),
        rf_channel_frequency__lte: z.string().exactOptional(),
        rf_channel_frequency__lt: z.string().exactOptional(),
        rf_channel_frequency__gte: z.string().exactOptional(),
        rf_channel_frequency__gt: z.string().exactOptional(),
        rf_channel_width__n: z.string().exactOptional(),
        rf_channel_width__lte: z.string().exactOptional(),
        rf_channel_width__lt: z.string().exactOptional(),
        rf_channel_width__gte: z.string().exactOptional(),
        rf_channel_width__gt: z.string().exactOptional(),
        tx_power__n: z.string().exactOptional(),
        tx_power__lte: z.string().exactOptional(),
        tx_power__lt: z.string().exactOptional(),
        tx_power__gte: z.string().exactOptional(),
        tx_power__gt: z.string().exactOptional(),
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
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        bridge_id__n: z.string().exactOptional(),
        lag_id__n: z.string().exactOptional(),
        speed__n: z.string().exactOptional(),
        speed__lte: z.string().exactOptional(),
        speed__lt: z.string().exactOptional(),
        speed__gte: z.string().exactOptional(),
        speed__gt: z.string().exactOptional(),
        duplex__n: z.string().exactOptional(),
        mac_address__n: z.string().exactOptional(),
        mac_address__ic: z.string().exactOptional(),
        mac_address__nic: z.string().exactOptional(),
        mac_address__iew: z.string().exactOptional(),
        mac_address__niew: z.string().exactOptional(),
        mac_address__isw: z.string().exactOptional(),
        mac_address__nisw: z.string().exactOptional(),
        mac_address__ie: z.string().exactOptional(),
        mac_address__nie: z.string().exactOptional(),
        wwn__n: z.string().exactOptional(),
        wwn__ic: z.string().exactOptional(),
        wwn__nic: z.string().exactOptional(),
        wwn__iew: z.string().exactOptional(),
        wwn__niew: z.string().exactOptional(),
        wwn__isw: z.string().exactOptional(),
        wwn__nisw: z.string().exactOptional(),
        wwn__ie: z.string().exactOptional(),
        wwn__nie: z.string().exactOptional(),
        vrf_id__n: z.string().exactOptional(),
        vrf__n: z.string().exactOptional(),
        vdc_id__n: z.string().exactOptional(),
        vdc_identifier__n: z.string().exactOptional(),
        vdc__n: z.string().exactOptional(),
        l2vpn_id__n: z.string().exactOptional(),
        l2vpn__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(InterfaceSchema),
      }),
    ),
  postDcimInterfaces: oc
    .route({ method: 'POST', path: '/dcim/interfaces/', tags: ['dcim'], successStatus: 201 })
    .input(WritableInterfaceSchema)
    .output(InterfaceSchema),
  putDcimInterfaces: oc
    .route({ method: 'PUT', path: '/dcim/interfaces/', tags: ['dcim'] })
    .input(WritableInterfaceSchema)
    .output(InterfaceSchema),
  deleteDcimInterfaces: oc.route({
    method: 'DELETE',
    path: '/dcim/interfaces/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimInterfaces: oc
    .route({ method: 'PATCH', path: '/dcim/interfaces/', tags: ['dcim'] })
    .input(WritableInterfaceSchema)
    .output(InterfaceSchema),
  getDcimInterfacesId: oc
    .route({ method: 'GET', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(InterfaceSchema),
  putDcimInterfacesId: oc
    .route({ method: 'PUT', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        bridge: z.int().nullable().exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        connected_endpoints: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
        connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
        count_fhrp_groups: z.int().meta({ readOnly: true }).exactOptional(),
        count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        duplex: z.enum(['half', 'full', 'auto']).nullable().exactOptional(),
        enabled: z.boolean().exactOptional(),
        l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        lag: z.int().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mac_address: z.string().nullable().exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        mgmt_only: z
          .boolean()
          .meta({ description: 'This interface is used only for out-of-band management' })
          .exactOptional(),
        mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
        module: z.int().nullable().exactOptional(),
        mtu: z.int().min(1).max(65536).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        parent: z.int().nullable().exactOptional(),
        poe_mode: z.enum(['pd', 'pse']).exactOptional(),
        poe_type: z
          .enum([
            'type1-ieee802.3af',
            'type2-ieee802.3at',
            'type2-ieee802.3az',
            'type3-ieee802.3bt',
            'type4-ieee802.3bt',
            'passive-24v-2pair',
            'passive-24v-4pair',
            'passive-48v-2pair',
            'passive-48v-4pair',
          ])
          .exactOptional(),
        rf_channel: z
          .enum([
            '2.4g-1-2412-22',
            '2.4g-2-2417-22',
            '2.4g-3-2422-22',
            '2.4g-4-2427-22',
            '2.4g-5-2432-22',
            '2.4g-6-2437-22',
            '2.4g-7-2442-22',
            '2.4g-8-2447-22',
            '2.4g-9-2452-22',
            '2.4g-10-2457-22',
            '2.4g-11-2462-22',
            '2.4g-12-2467-22',
            '2.4g-13-2472-22',
            '5g-32-5160-20',
            '5g-34-5170-40',
            '5g-36-5180-20',
            '5g-38-5190-40',
            '5g-40-5200-20',
            '5g-42-5210-80',
            '5g-44-5220-20',
            '5g-46-5230-40',
            '5g-48-5240-20',
            '5g-50-5250-160',
            '5g-52-5260-20',
            '5g-54-5270-40',
            '5g-56-5280-20',
            '5g-58-5290-80',
            '5g-60-5300-20',
            '5g-62-5310-40',
            '5g-64-5320-20',
            '5g-100-5500-20',
            '5g-102-5510-40',
            '5g-104-5520-20',
            '5g-106-5530-80',
            '5g-108-5540-20',
            '5g-110-5550-40',
            '5g-112-5560-20',
            '5g-114-5570-160',
            '5g-116-5580-20',
            '5g-118-5590-40',
            '5g-120-5600-20',
            '5g-122-5610-80',
            '5g-124-5620-20',
            '5g-126-5630-40',
            '5g-128-5640-20',
            '5g-132-5660-20',
            '5g-134-5670-40',
            '5g-136-5680-20',
            '5g-138-5690-80',
            '5g-140-5700-20',
            '5g-142-5710-40',
            '5g-144-5720-20',
            '5g-149-5745-20',
            '5g-151-5755-40',
            '5g-153-5765-20',
            '5g-155-5775-80',
            '5g-157-5785-20',
            '5g-159-5795-40',
            '5g-161-5805-20',
            '5g-163-5815-160',
            '5g-165-5825-20',
            '5g-167-5835-40',
            '5g-169-5845-20',
            '5g-171-5855-80',
            '5g-173-5865-20',
            '5g-175-5875-40',
            '5g-177-5885-20',
            '6g-1-5955-20',
            '6g-3-5965-40',
            '6g-5-5975-20',
            '6g-7-5985-80',
            '6g-9-5995-20',
            '6g-11-6005-40',
            '6g-13-6015-20',
            '6g-15-6025-160',
            '6g-17-6035-20',
            '6g-19-6045-40',
            '6g-21-6055-20',
            '6g-23-6065-80',
            '6g-25-6075-20',
            '6g-27-6085-40',
            '6g-29-6095-20',
            '6g-31-6105-320',
            '6g-33-6115-20',
            '6g-35-6125-40',
            '6g-37-6135-20',
            '6g-39-6145-80',
            '6g-41-6155-20',
            '6g-43-6165-40',
            '6g-45-6175-20',
            '6g-47-6185-160',
            '6g-49-6195-20',
            '6g-51-6205-40',
            '6g-53-6215-20',
            '6g-55-6225-80',
            '6g-57-6235-20',
            '6g-59-6245-40',
            '6g-61-6255-20',
            '6g-65-6275-20',
            '6g-67-6285-40',
            '6g-69-6295-20',
            '6g-71-6305-80',
            '6g-73-6315-20',
            '6g-75-6325-40',
            '6g-77-6335-20',
            '6g-79-6345-160',
            '6g-81-6355-20',
            '6g-83-6365-40',
            '6g-85-6375-20',
            '6g-87-6385-80',
            '6g-89-6395-20',
            '6g-91-6405-40',
            '6g-93-6415-20',
            '6g-95-6425-320',
            '6g-97-6435-20',
            '6g-99-6445-40',
            '6g-101-6455-20',
            '6g-103-6465-80',
            '6g-105-6475-20',
            '6g-107-6485-40',
            '6g-109-6495-20',
            '6g-111-6505-160',
            '6g-113-6515-20',
            '6g-115-6525-40',
            '6g-117-6535-20',
            '6g-119-6545-80',
            '6g-121-6555-20',
            '6g-123-6565-40',
            '6g-125-6575-20',
            '6g-129-6595-20',
            '6g-131-6605-40',
            '6g-133-6615-20',
            '6g-135-6625-80',
            '6g-137-6635-20',
            '6g-139-6645-40',
            '6g-141-6655-20',
            '6g-143-6665-160',
            '6g-145-6675-20',
            '6g-147-6685-40',
            '6g-149-6695-20',
            '6g-151-6705-80',
            '6g-153-6715-20',
            '6g-155-6725-40',
            '6g-157-6735-20',
            '6g-159-6745-320',
            '6g-161-6755-20',
            '6g-163-6765-40',
            '6g-165-6775-20',
            '6g-167-6785-80',
            '6g-169-6795-20',
            '6g-171-6805-40',
            '6g-173-6815-20',
            '6g-175-6825-160',
            '6g-177-6835-20',
            '6g-179-6845-40',
            '6g-181-6855-20',
            '6g-183-6865-80',
            '6g-185-6875-20',
            '6g-187-6885-40',
            '6g-189-6895-20',
            '6g-193-6915-20',
            '6g-195-6925-40',
            '6g-197-6935-20',
            '6g-199-6945-80',
            '6g-201-6955-20',
            '6g-203-6965-40',
            '6g-205-6975-20',
            '6g-207-6985-160',
            '6g-209-6995-20',
            '6g-211-7005-40',
            '6g-213-7015-20',
            '6g-215-7025-80',
            '6g-217-7035-20',
            '6g-219-7045-40',
            '6g-221-7055-20',
            '6g-225-7075-20',
            '6g-227-7085-40',
            '6g-229-7095-20',
            '6g-233-7115-20',
            '60g-1-58320-2160',
            '60g-2-60480-2160',
            '60g-3-62640-2160',
            '60g-4-64800-2160',
            '60g-5-66960-2160',
            '60g-6-69120-2160',
            '60g-9-59400-4320',
            '60g-10-61560-4320',
            '60g-11-63720-4320',
            '60g-12-65880-4320',
            '60g-13-68040-4320',
            '60g-17-60480-6480',
            '60g-18-62640-6480',
            '60g-19-64800-6480',
            '60g-20-66960-6480',
            '60g-25-61560-6480',
            '60g-26-63720-6480',
            '60g-27-65880-6480',
          ])
          .exactOptional(),
        rf_channel_frequency: z.number().nullable().exactOptional(),
        rf_channel_width: z.number().nullable().exactOptional(),
        rf_role: z.enum(['ap', 'station']).exactOptional(),
        speed: z.int().min(0).max(2147483647).nullable().exactOptional(),
        tagged_vlans: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tx_power: z.int().min(0).max(127).nullable().exactOptional(),
        type: z.enum([
          'virtual',
          'bridge',
          'lag',
          '100base-fx',
          '100base-lfx',
          '100base-tx',
          '100base-t1',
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
          '50gbase-x-sfp56',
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
          '800gbase-x-qsfpdd',
          '800gbase-x-osfp',
          '1000base-kx',
          '10gbase-kr',
          '10gbase-kx4',
          '25gbase-kr',
          '40gbase-kr4',
          '50gbase-kr',
          '100gbase-kp4',
          '100gbase-kr2',
          '100gbase-kr4',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'ieee802.11ay',
          'ieee802.15.1',
          'other-wireless',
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
          '64gfc-qsfpp',
          '128gfc-qsfp28',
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
          'xdsl',
          'docsis',
          'gpon',
          'xg-pon',
          'xgs-pon',
          'ng-pon2',
          'epon',
          '10g-epon',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'cisco-stackwise-80',
          'cisco-stackwise-160',
          'cisco-stackwise-320',
          'cisco-stackwise-480',
          'cisco-stackwise-1t',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
        untagged_vlan: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vdcs: z.array(z.int()).refine((val) => new Set(val).size === val.length),
        vrf: z.int().nullable().exactOptional(),
        wireless_lans: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        wireless_link: z.int().nullable().exactOptional(),
        wwn: z.string().nullable().meta({ description: '64-bit World Wide Name' }).exactOptional(),
      }),
    )
    .output(InterfaceSchema),
  deleteDcimInterfacesId: oc
    .route({ method: 'DELETE', path: '/dcim/interfaces/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimInterfacesId: oc
    .route({ method: 'PATCH', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        bridge: z.int().nullable().exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        connected_endpoints: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
        connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
        count_fhrp_groups: z.int().meta({ readOnly: true }).exactOptional(),
        count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        duplex: z.enum(['half', 'full', 'auto']).nullable().exactOptional(),
        enabled: z.boolean().exactOptional(),
        l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        lag: z.int().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mac_address: z.string().nullable().exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        mgmt_only: z
          .boolean()
          .meta({ description: 'This interface is used only for out-of-band management' })
          .exactOptional(),
        mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
        module: z.int().nullable().exactOptional(),
        mtu: z.int().min(1).max(65536).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        parent: z.int().nullable().exactOptional(),
        poe_mode: z.enum(['pd', 'pse']).exactOptional(),
        poe_type: z
          .enum([
            'type1-ieee802.3af',
            'type2-ieee802.3at',
            'type2-ieee802.3az',
            'type3-ieee802.3bt',
            'type4-ieee802.3bt',
            'passive-24v-2pair',
            'passive-24v-4pair',
            'passive-48v-2pair',
            'passive-48v-4pair',
          ])
          .exactOptional(),
        rf_channel: z
          .enum([
            '2.4g-1-2412-22',
            '2.4g-2-2417-22',
            '2.4g-3-2422-22',
            '2.4g-4-2427-22',
            '2.4g-5-2432-22',
            '2.4g-6-2437-22',
            '2.4g-7-2442-22',
            '2.4g-8-2447-22',
            '2.4g-9-2452-22',
            '2.4g-10-2457-22',
            '2.4g-11-2462-22',
            '2.4g-12-2467-22',
            '2.4g-13-2472-22',
            '5g-32-5160-20',
            '5g-34-5170-40',
            '5g-36-5180-20',
            '5g-38-5190-40',
            '5g-40-5200-20',
            '5g-42-5210-80',
            '5g-44-5220-20',
            '5g-46-5230-40',
            '5g-48-5240-20',
            '5g-50-5250-160',
            '5g-52-5260-20',
            '5g-54-5270-40',
            '5g-56-5280-20',
            '5g-58-5290-80',
            '5g-60-5300-20',
            '5g-62-5310-40',
            '5g-64-5320-20',
            '5g-100-5500-20',
            '5g-102-5510-40',
            '5g-104-5520-20',
            '5g-106-5530-80',
            '5g-108-5540-20',
            '5g-110-5550-40',
            '5g-112-5560-20',
            '5g-114-5570-160',
            '5g-116-5580-20',
            '5g-118-5590-40',
            '5g-120-5600-20',
            '5g-122-5610-80',
            '5g-124-5620-20',
            '5g-126-5630-40',
            '5g-128-5640-20',
            '5g-132-5660-20',
            '5g-134-5670-40',
            '5g-136-5680-20',
            '5g-138-5690-80',
            '5g-140-5700-20',
            '5g-142-5710-40',
            '5g-144-5720-20',
            '5g-149-5745-20',
            '5g-151-5755-40',
            '5g-153-5765-20',
            '5g-155-5775-80',
            '5g-157-5785-20',
            '5g-159-5795-40',
            '5g-161-5805-20',
            '5g-163-5815-160',
            '5g-165-5825-20',
            '5g-167-5835-40',
            '5g-169-5845-20',
            '5g-171-5855-80',
            '5g-173-5865-20',
            '5g-175-5875-40',
            '5g-177-5885-20',
            '6g-1-5955-20',
            '6g-3-5965-40',
            '6g-5-5975-20',
            '6g-7-5985-80',
            '6g-9-5995-20',
            '6g-11-6005-40',
            '6g-13-6015-20',
            '6g-15-6025-160',
            '6g-17-6035-20',
            '6g-19-6045-40',
            '6g-21-6055-20',
            '6g-23-6065-80',
            '6g-25-6075-20',
            '6g-27-6085-40',
            '6g-29-6095-20',
            '6g-31-6105-320',
            '6g-33-6115-20',
            '6g-35-6125-40',
            '6g-37-6135-20',
            '6g-39-6145-80',
            '6g-41-6155-20',
            '6g-43-6165-40',
            '6g-45-6175-20',
            '6g-47-6185-160',
            '6g-49-6195-20',
            '6g-51-6205-40',
            '6g-53-6215-20',
            '6g-55-6225-80',
            '6g-57-6235-20',
            '6g-59-6245-40',
            '6g-61-6255-20',
            '6g-65-6275-20',
            '6g-67-6285-40',
            '6g-69-6295-20',
            '6g-71-6305-80',
            '6g-73-6315-20',
            '6g-75-6325-40',
            '6g-77-6335-20',
            '6g-79-6345-160',
            '6g-81-6355-20',
            '6g-83-6365-40',
            '6g-85-6375-20',
            '6g-87-6385-80',
            '6g-89-6395-20',
            '6g-91-6405-40',
            '6g-93-6415-20',
            '6g-95-6425-320',
            '6g-97-6435-20',
            '6g-99-6445-40',
            '6g-101-6455-20',
            '6g-103-6465-80',
            '6g-105-6475-20',
            '6g-107-6485-40',
            '6g-109-6495-20',
            '6g-111-6505-160',
            '6g-113-6515-20',
            '6g-115-6525-40',
            '6g-117-6535-20',
            '6g-119-6545-80',
            '6g-121-6555-20',
            '6g-123-6565-40',
            '6g-125-6575-20',
            '6g-129-6595-20',
            '6g-131-6605-40',
            '6g-133-6615-20',
            '6g-135-6625-80',
            '6g-137-6635-20',
            '6g-139-6645-40',
            '6g-141-6655-20',
            '6g-143-6665-160',
            '6g-145-6675-20',
            '6g-147-6685-40',
            '6g-149-6695-20',
            '6g-151-6705-80',
            '6g-153-6715-20',
            '6g-155-6725-40',
            '6g-157-6735-20',
            '6g-159-6745-320',
            '6g-161-6755-20',
            '6g-163-6765-40',
            '6g-165-6775-20',
            '6g-167-6785-80',
            '6g-169-6795-20',
            '6g-171-6805-40',
            '6g-173-6815-20',
            '6g-175-6825-160',
            '6g-177-6835-20',
            '6g-179-6845-40',
            '6g-181-6855-20',
            '6g-183-6865-80',
            '6g-185-6875-20',
            '6g-187-6885-40',
            '6g-189-6895-20',
            '6g-193-6915-20',
            '6g-195-6925-40',
            '6g-197-6935-20',
            '6g-199-6945-80',
            '6g-201-6955-20',
            '6g-203-6965-40',
            '6g-205-6975-20',
            '6g-207-6985-160',
            '6g-209-6995-20',
            '6g-211-7005-40',
            '6g-213-7015-20',
            '6g-215-7025-80',
            '6g-217-7035-20',
            '6g-219-7045-40',
            '6g-221-7055-20',
            '6g-225-7075-20',
            '6g-227-7085-40',
            '6g-229-7095-20',
            '6g-233-7115-20',
            '60g-1-58320-2160',
            '60g-2-60480-2160',
            '60g-3-62640-2160',
            '60g-4-64800-2160',
            '60g-5-66960-2160',
            '60g-6-69120-2160',
            '60g-9-59400-4320',
            '60g-10-61560-4320',
            '60g-11-63720-4320',
            '60g-12-65880-4320',
            '60g-13-68040-4320',
            '60g-17-60480-6480',
            '60g-18-62640-6480',
            '60g-19-64800-6480',
            '60g-20-66960-6480',
            '60g-25-61560-6480',
            '60g-26-63720-6480',
            '60g-27-65880-6480',
          ])
          .exactOptional(),
        rf_channel_frequency: z.number().nullable().exactOptional(),
        rf_channel_width: z.number().nullable().exactOptional(),
        rf_role: z.enum(['ap', 'station']).exactOptional(),
        speed: z.int().min(0).max(2147483647).nullable().exactOptional(),
        tagged_vlans: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tx_power: z.int().min(0).max(127).nullable().exactOptional(),
        type: z.enum([
          'virtual',
          'bridge',
          'lag',
          '100base-fx',
          '100base-lfx',
          '100base-tx',
          '100base-t1',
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
          '50gbase-x-sfp56',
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
          '800gbase-x-qsfpdd',
          '800gbase-x-osfp',
          '1000base-kx',
          '10gbase-kr',
          '10gbase-kx4',
          '25gbase-kr',
          '40gbase-kr4',
          '50gbase-kr',
          '100gbase-kp4',
          '100gbase-kr2',
          '100gbase-kr4',
          'ieee802.11a',
          'ieee802.11g',
          'ieee802.11n',
          'ieee802.11ac',
          'ieee802.11ad',
          'ieee802.11ax',
          'ieee802.11ay',
          'ieee802.15.1',
          'other-wireless',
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
          '64gfc-qsfpp',
          '128gfc-qsfp28',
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
          'xdsl',
          'docsis',
          'gpon',
          'xg-pon',
          'xgs-pon',
          'ng-pon2',
          'epon',
          '10g-epon',
          'cisco-stackwise',
          'cisco-stackwise-plus',
          'cisco-flexstack',
          'cisco-flexstack-plus',
          'cisco-stackwise-80',
          'cisco-stackwise-160',
          'cisco-stackwise-320',
          'cisco-stackwise-480',
          'cisco-stackwise-1t',
          'juniper-vcp',
          'extreme-summitstack',
          'extreme-summitstack-128',
          'extreme-summitstack-256',
          'extreme-summitstack-512',
          'other',
        ]),
        untagged_vlan: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vdcs: z.array(z.int()).refine((val) => new Set(val).size === val.length),
        vrf: z.int().nullable().exactOptional(),
        wireless_lans: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        wireless_link: z.int().nullable().exactOptional(),
        wwn: z.string().nullable().meta({ description: '64-bit World Wide Name' }).exactOptional(),
      }),
    )
    .output(InterfaceSchema),
  getDcimInterfacesIdTrace: oc
    .route({
      method: 'GET',
      path: '/dcim/interfaces/{id}/trace/',
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(InterfaceSchema),
  getDcimInventoryItemRoles: oc
    .route({ method: 'GET', path: '/dcim/inventory-item-roles/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        color: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(InventoryItemRoleSchema),
      }),
    ),
  postDcimInventoryItemRoles: oc
    .route({
      method: 'POST',
      path: '/dcim/inventory-item-roles/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(InventoryItemRoleSchema)
    .output(InventoryItemRoleSchema),
  putDcimInventoryItemRoles: oc
    .route({ method: 'PUT', path: '/dcim/inventory-item-roles/', tags: ['dcim'] })
    .input(InventoryItemRoleSchema)
    .output(InventoryItemRoleSchema),
  deleteDcimInventoryItemRoles: oc.route({
    method: 'DELETE',
    path: '/dcim/inventory-item-roles/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimInventoryItemRoles: oc
    .route({ method: 'PATCH', path: '/dcim/inventory-item-roles/', tags: ['dcim'] })
    .input(InventoryItemRoleSchema)
    .output(InventoryItemRoleSchema),
  getDcimInventoryItemRolesId: oc
    .route({ method: 'GET', path: '/dcim/inventory-item-roles/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(InventoryItemRoleSchema),
  putDcimInventoryItemRolesId: oc
    .route({ method: 'PUT', path: '/dcim/inventory-item-roles/{id}/', tags: ['dcim'] })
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
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(InventoryItemRoleSchema),
  deleteDcimInventoryItemRolesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/inventory-item-roles/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimInventoryItemRolesId: oc
    .route({ method: 'PATCH', path: '/dcim/inventory-item-roles/{id}/', tags: ['dcim'] })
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
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(InventoryItemRoleSchema),
  getDcimInventoryItemTemplates: oc
    .route({ method: 'GET', path: '/dcim/inventory-item-templates/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        part_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        component_type: z.string().exactOptional(),
        component_id: z.string().exactOptional(),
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
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        part_id__n: z.string().exactOptional(),
        part_id__ic: z.string().exactOptional(),
        part_id__nic: z.string().exactOptional(),
        part_id__iew: z.string().exactOptional(),
        part_id__niew: z.string().exactOptional(),
        part_id__isw: z.string().exactOptional(),
        part_id__nisw: z.string().exactOptional(),
        part_id__ie: z.string().exactOptional(),
        part_id__nie: z.string().exactOptional(),
        part_id__empty: z.string().exactOptional(),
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
        devicetype_id__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        component_type__n: z.string().exactOptional(),
        component_id__n: z.string().exactOptional(),
        component_id__lte: z.string().exactOptional(),
        component_id__lt: z.string().exactOptional(),
        component_id__gte: z.string().exactOptional(),
        component_id__gt: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(InventoryItemTemplateSchema),
      }),
    ),
  postDcimInventoryItemTemplates: oc
    .route({
      method: 'POST',
      path: '/dcim/inventory-item-templates/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(WritableInventoryItemTemplateSchema)
    .output(InventoryItemTemplateSchema),
  putDcimInventoryItemTemplates: oc
    .route({ method: 'PUT', path: '/dcim/inventory-item-templates/', tags: ['dcim'] })
    .input(WritableInventoryItemTemplateSchema)
    .output(InventoryItemTemplateSchema),
  deleteDcimInventoryItemTemplates: oc.route({
    method: 'DELETE',
    path: '/dcim/inventory-item-templates/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimInventoryItemTemplates: oc
    .route({ method: 'PATCH', path: '/dcim/inventory-item-templates/', tags: ['dcim'] })
    .input(WritableInventoryItemTemplateSchema)
    .output(InventoryItemTemplateSchema),
  getDcimInventoryItemTemplatesId: oc
    .route({ method: 'GET', path: '/dcim/inventory-item-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(InventoryItemTemplateSchema),
  putDcimInventoryItemTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/inventory-item-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        component: z.object({}).meta({ readOnly: true }).exactOptional(),
        component_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
        component_type: z.string().nullable().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        manufacturer: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        parent: z.int().nullable().exactOptional(),
        part_id: z
          .string()
          .max(50)
          .meta({ description: 'Manufacturer-assigned part identifier' })
          .exactOptional(),
        role: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(InventoryItemTemplateSchema),
  deleteDcimInventoryItemTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/inventory-item-templates/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimInventoryItemTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/inventory-item-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        component: z.object({}).meta({ readOnly: true }).exactOptional(),
        component_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
        component_type: z.string().nullable().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        manufacturer: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        parent: z.int().nullable().exactOptional(),
        part_id: z
          .string()
          .max(50)
          .meta({ description: 'Manufacturer-assigned part identifier' })
          .exactOptional(),
        role: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(InventoryItemTemplateSchema),
  getDcimInventoryItems: oc
    .route({ method: 'GET', path: '/dcim/inventory-items/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        part_id: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        discovered: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        component_type: z.string().exactOptional(),
        component_id: z.string().exactOptional(),
        serial: z.string().exactOptional(),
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
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        part_id__n: z.string().exactOptional(),
        part_id__ic: z.string().exactOptional(),
        part_id__nic: z.string().exactOptional(),
        part_id__iew: z.string().exactOptional(),
        part_id__niew: z.string().exactOptional(),
        part_id__isw: z.string().exactOptional(),
        part_id__nisw: z.string().exactOptional(),
        part_id__ie: z.string().exactOptional(),
        part_id__nie: z.string().exactOptional(),
        part_id__empty: z.string().exactOptional(),
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        asset_tag__empty: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        component_type__n: z.string().exactOptional(),
        component_id__n: z.string().exactOptional(),
        component_id__lte: z.string().exactOptional(),
        component_id__lt: z.string().exactOptional(),
        component_id__gte: z.string().exactOptional(),
        component_id__gt: z.string().exactOptional(),
        serial__n: z.string().exactOptional(),
        serial__ic: z.string().exactOptional(),
        serial__nic: z.string().exactOptional(),
        serial__iew: z.string().exactOptional(),
        serial__niew: z.string().exactOptional(),
        serial__isw: z.string().exactOptional(),
        serial__nisw: z.string().exactOptional(),
        serial__ie: z.string().exactOptional(),
        serial__nie: z.string().exactOptional(),
        serial__empty: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(InventoryItemSchema),
      }),
    ),
  postDcimInventoryItems: oc
    .route({ method: 'POST', path: '/dcim/inventory-items/', tags: ['dcim'], successStatus: 201 })
    .input(WritableInventoryItemSchema)
    .output(InventoryItemSchema),
  putDcimInventoryItems: oc
    .route({ method: 'PUT', path: '/dcim/inventory-items/', tags: ['dcim'] })
    .input(WritableInventoryItemSchema)
    .output(InventoryItemSchema),
  deleteDcimInventoryItems: oc.route({
    method: 'DELETE',
    path: '/dcim/inventory-items/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimInventoryItems: oc
    .route({ method: 'PATCH', path: '/dcim/inventory-items/', tags: ['dcim'] })
    .input(WritableInventoryItemSchema)
    .output(InventoryItemSchema),
  getDcimInventoryItemsId: oc
    .route({ method: 'GET', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(InventoryItemSchema),
  putDcimInventoryItemsId: oc
    .route({ method: 'PUT', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this item' })
          .exactOptional(),
        component: z.object({}).meta({ readOnly: true }).exactOptional(),
        component_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
        component_type: z.string().nullable().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        discovered: z
          .boolean()
          .meta({ description: 'This item was automatically discovered' })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        manufacturer: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        parent: z.int().nullable().exactOptional(),
        part_id: z
          .string()
          .max(50)
          .meta({ description: 'Manufacturer-assigned part identifier' })
          .exactOptional(),
        role: z.int().nullable().exactOptional(),
        serial: z.string().max(50).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(InventoryItemSchema),
  deleteDcimInventoryItemsId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/inventory-items/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimInventoryItemsId: oc
    .route({ method: 'PATCH', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this item' })
          .exactOptional(),
        component: z.object({}).meta({ readOnly: true }).exactOptional(),
        component_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
        component_type: z.string().nullable().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        discovered: z
          .boolean()
          .meta({ description: 'This item was automatically discovered' })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        manufacturer: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        parent: z.int().nullable().exactOptional(),
        part_id: z
          .string()
          .max(50)
          .meta({ description: 'Manufacturer-assigned part identifier' })
          .exactOptional(),
        role: z.int().nullable().exactOptional(),
        serial: z.string().max(50).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(InventoryItemSchema),
  getDcimLocations: oc
    .route({ method: 'GET', path: '/dcim/locations/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        status: z.string().exactOptional(),
        description: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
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
        status__n: z.string().exactOptional(),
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
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(LocationSchema),
      }),
    ),
  postDcimLocations: oc
    .route({ method: 'POST', path: '/dcim/locations/', tags: ['dcim'], successStatus: 201 })
    .input(WritableLocationSchema)
    .output(LocationSchema),
  putDcimLocations: oc
    .route({ method: 'PUT', path: '/dcim/locations/', tags: ['dcim'] })
    .input(WritableLocationSchema)
    .output(LocationSchema),
  deleteDcimLocations: oc.route({
    method: 'DELETE',
    path: '/dcim/locations/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimLocations: oc
    .route({ method: 'PATCH', path: '/dcim/locations/', tags: ['dcim'] })
    .input(WritableLocationSchema)
    .output(LocationSchema),
  getDcimLocationsId: oc
    .route({ method: 'GET', path: '/dcim/locations/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(LocationSchema),
  putDcimLocationsId: oc
    .route({ method: 'PUT', path: '/dcim/locations/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parent: z.int().nullable().exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site: z.int(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        status: z
          .enum(['planned', 'staging', 'active', 'decommissioning', 'retired'])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(LocationSchema),
  deleteDcimLocationsId: oc
    .route({ method: 'DELETE', path: '/dcim/locations/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimLocationsId: oc
    .route({ method: 'PATCH', path: '/dcim/locations/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parent: z.int().nullable().exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site: z.int(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        status: z
          .enum(['planned', 'staging', 'active', 'decommissioning', 'retired'])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(LocationSchema),
  getDcimManufacturers: oc
    .route({ method: 'GET', path: '/dcim/manufacturers/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ManufacturerSchema),
      }),
    ),
  postDcimManufacturers: oc
    .route({ method: 'POST', path: '/dcim/manufacturers/', tags: ['dcim'], successStatus: 201 })
    .input(ManufacturerSchema)
    .output(ManufacturerSchema),
  putDcimManufacturers: oc
    .route({ method: 'PUT', path: '/dcim/manufacturers/', tags: ['dcim'] })
    .input(ManufacturerSchema)
    .output(ManufacturerSchema),
  deleteDcimManufacturers: oc.route({
    method: 'DELETE',
    path: '/dcim/manufacturers/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimManufacturers: oc
    .route({ method: 'PATCH', path: '/dcim/manufacturers/', tags: ['dcim'] })
    .input(ManufacturerSchema)
    .output(ManufacturerSchema),
  getDcimManufacturersId: oc
    .route({ method: 'GET', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ManufacturerSchema),
  putDcimManufacturersId: oc
    .route({ method: 'PUT', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        devicetype_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        platform_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ManufacturerSchema),
  deleteDcimManufacturersId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/manufacturers/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimManufacturersId: oc
    .route({ method: 'PATCH', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        devicetype_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        platform_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ManufacturerSchema),
  getDcimModuleBayTemplates: oc
    .route({ method: 'GET', path: '/dcim/module-bay-templates/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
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
        devicetype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ModuleBayTemplateSchema),
      }),
    ),
  postDcimModuleBayTemplates: oc
    .route({
      method: 'POST',
      path: '/dcim/module-bay-templates/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(WritableModuleBayTemplateSchema)
    .output(ModuleBayTemplateSchema),
  putDcimModuleBayTemplates: oc
    .route({ method: 'PUT', path: '/dcim/module-bay-templates/', tags: ['dcim'] })
    .input(WritableModuleBayTemplateSchema)
    .output(ModuleBayTemplateSchema),
  deleteDcimModuleBayTemplates: oc.route({
    method: 'DELETE',
    path: '/dcim/module-bay-templates/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimModuleBayTemplates: oc
    .route({ method: 'PATCH', path: '/dcim/module-bay-templates/', tags: ['dcim'] })
    .input(WritableModuleBayTemplateSchema)
    .output(ModuleBayTemplateSchema),
  getDcimModuleBayTemplatesId: oc
    .route({ method: 'GET', path: '/dcim/module-bay-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ModuleBayTemplateSchema),
  putDcimModuleBayTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/module-bay-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        position: z
          .string()
          .max(30)
          .meta({ description: 'Identifier to reference when renaming installed components' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ModuleBayTemplateSchema),
  deleteDcimModuleBayTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/module-bay-templates/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimModuleBayTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/module-bay-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        position: z
          .string()
          .max(30)
          .meta({ description: 'Identifier to reference when renaming installed components' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ModuleBayTemplateSchema),
  getDcimModuleBays: oc
    .route({ method: 'GET', path: '/dcim/module-bays/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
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
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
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
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ModuleBaySchema),
      }),
    ),
  postDcimModuleBays: oc
    .route({ method: 'POST', path: '/dcim/module-bays/', tags: ['dcim'], successStatus: 201 })
    .input(WritableModuleBaySchema)
    .output(ModuleBaySchema),
  putDcimModuleBays: oc
    .route({ method: 'PUT', path: '/dcim/module-bays/', tags: ['dcim'] })
    .input(WritableModuleBaySchema)
    .output(ModuleBaySchema),
  deleteDcimModuleBays: oc.route({
    method: 'DELETE',
    path: '/dcim/module-bays/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimModuleBays: oc
    .route({ method: 'PATCH', path: '/dcim/module-bays/', tags: ['dcim'] })
    .input(WritableModuleBaySchema)
    .output(ModuleBaySchema),
  getDcimModuleBaysId: oc
    .route({ method: 'GET', path: '/dcim/module-bays/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ModuleBaySchema),
  putDcimModuleBaysId: oc
    .route({ method: 'PUT', path: '/dcim/module-bays/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        installed_module: z.int(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(64),
        position: z
          .string()
          .max(30)
          .meta({ description: 'Identifier to reference when renaming installed components' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ModuleBaySchema),
  deleteDcimModuleBaysId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/module-bays/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimModuleBaysId: oc
    .route({ method: 'PATCH', path: '/dcim/module-bays/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        installed_module: z.int(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(64),
        position: z
          .string()
          .max(30)
          .meta({ description: 'Identifier to reference when renaming installed components' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ModuleBaySchema),
  getDcimModuleTypes: oc
    .route({ method: 'GET', path: '/dcim/module-types/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        part_number: z.string().exactOptional(),
        weight: z.string().exactOptional(),
        weight_unit: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        console_ports: z.string().exactOptional(),
        console_server_ports: z.string().exactOptional(),
        power_ports: z.string().exactOptional(),
        power_outlets: z.string().exactOptional(),
        interfaces: z.string().exactOptional(),
        pass_through_ports: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        model__n: z.string().exactOptional(),
        model__ic: z.string().exactOptional(),
        model__nic: z.string().exactOptional(),
        model__iew: z.string().exactOptional(),
        model__niew: z.string().exactOptional(),
        model__isw: z.string().exactOptional(),
        model__nisw: z.string().exactOptional(),
        model__ie: z.string().exactOptional(),
        model__nie: z.string().exactOptional(),
        model__empty: z.string().exactOptional(),
        part_number__n: z.string().exactOptional(),
        part_number__ic: z.string().exactOptional(),
        part_number__nic: z.string().exactOptional(),
        part_number__iew: z.string().exactOptional(),
        part_number__niew: z.string().exactOptional(),
        part_number__isw: z.string().exactOptional(),
        part_number__nisw: z.string().exactOptional(),
        part_number__ie: z.string().exactOptional(),
        part_number__nie: z.string().exactOptional(),
        part_number__empty: z.string().exactOptional(),
        weight__n: z.string().exactOptional(),
        weight__lte: z.string().exactOptional(),
        weight__lt: z.string().exactOptional(),
        weight__gte: z.string().exactOptional(),
        weight__gt: z.string().exactOptional(),
        weight_unit__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ModuleTypeSchema),
      }),
    ),
  postDcimModuleTypes: oc
    .route({ method: 'POST', path: '/dcim/module-types/', tags: ['dcim'], successStatus: 201 })
    .input(WritableModuleTypeSchema)
    .output(ModuleTypeSchema),
  putDcimModuleTypes: oc
    .route({ method: 'PUT', path: '/dcim/module-types/', tags: ['dcim'] })
    .input(WritableModuleTypeSchema)
    .output(ModuleTypeSchema),
  deleteDcimModuleTypes: oc.route({
    method: 'DELETE',
    path: '/dcim/module-types/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimModuleTypes: oc
    .route({ method: 'PATCH', path: '/dcim/module-types/', tags: ['dcim'] })
    .input(WritableModuleTypeSchema)
    .output(ModuleTypeSchema),
  getDcimModuleTypesId: oc
    .route({ method: 'GET', path: '/dcim/module-types/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ModuleTypeSchema),
  putDcimModuleTypesId: oc
    .route({ method: 'PUT', path: '/dcim/module-types/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        manufacturer: z.int(),
        model: z.string().min(1).max(100),
        part_number: z
          .string()
          .max(50)
          .meta({ description: 'Discrete part number (optional)' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        weight: z.number().nullable().exactOptional(),
        weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
      }),
    )
    .output(ModuleTypeSchema),
  deleteDcimModuleTypesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/module-types/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimModuleTypesId: oc
    .route({ method: 'PATCH', path: '/dcim/module-types/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        manufacturer: z.int(),
        model: z.string().min(1).max(100),
        part_number: z
          .string()
          .max(50)
          .meta({ description: 'Discrete part number (optional)' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        weight: z.number().nullable().exactOptional(),
        weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
      }),
    )
    .output(ModuleTypeSchema),
  getDcimModules: oc
    .route({ method: 'GET', path: '/dcim/modules/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        status: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        module_type_id: z.string().exactOptional(),
        module_type: z.string().exactOptional(),
        module_bay_id: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        asset_tag__empty: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        module_type_id__n: z.string().exactOptional(),
        module_type__n: z.string().exactOptional(),
        module_bay_id__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        serial__n: z.string().exactOptional(),
        serial__ic: z.string().exactOptional(),
        serial__nic: z.string().exactOptional(),
        serial__iew: z.string().exactOptional(),
        serial__niew: z.string().exactOptional(),
        serial__isw: z.string().exactOptional(),
        serial__nisw: z.string().exactOptional(),
        serial__ie: z.string().exactOptional(),
        serial__nie: z.string().exactOptional(),
        serial__empty: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ModuleSchema),
      }),
    ),
  postDcimModules: oc
    .route({ method: 'POST', path: '/dcim/modules/', tags: ['dcim'], successStatus: 201 })
    .input(WritableModuleSchema)
    .output(ModuleSchema),
  putDcimModules: oc
    .route({ method: 'PUT', path: '/dcim/modules/', tags: ['dcim'] })
    .input(WritableModuleSchema)
    .output(ModuleSchema),
  deleteDcimModules: oc.route({
    method: 'DELETE',
    path: '/dcim/modules/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimModules: oc
    .route({ method: 'PATCH', path: '/dcim/modules/', tags: ['dcim'] })
    .input(WritableModuleSchema)
    .output(ModuleSchema),
  getDcimModulesId: oc
    .route({ method: 'GET', path: '/dcim/modules/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ModuleSchema),
  putDcimModulesId: oc
    .route({ method: 'PUT', path: '/dcim/modules/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this device' })
          .exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        module_bay: z.int(),
        module_type: z.int(),
        serial: z.string().max(50).exactOptional(),
        status: z
          .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ModuleSchema),
  deleteDcimModulesId: oc
    .route({ method: 'DELETE', path: '/dcim/modules/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimModulesId: oc
    .route({ method: 'PATCH', path: '/dcim/modules/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this device' })
          .exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        module_bay: z.int(),
        module_type: z.int(),
        serial: z.string().max(50).exactOptional(),
        status: z
          .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ModuleSchema),
  getDcimPlatforms: oc
    .route({ method: 'GET', path: '/dcim/platforms/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        napalm_driver: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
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
        napalm_driver__n: z.string().exactOptional(),
        napalm_driver__ic: z.string().exactOptional(),
        napalm_driver__nic: z.string().exactOptional(),
        napalm_driver__iew: z.string().exactOptional(),
        napalm_driver__niew: z.string().exactOptional(),
        napalm_driver__isw: z.string().exactOptional(),
        napalm_driver__nisw: z.string().exactOptional(),
        napalm_driver__ie: z.string().exactOptional(),
        napalm_driver__nie: z.string().exactOptional(),
        napalm_driver__empty: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(PlatformSchema),
      }),
    ),
  postDcimPlatforms: oc
    .route({ method: 'POST', path: '/dcim/platforms/', tags: ['dcim'], successStatus: 201 })
    .input(WritablePlatformSchema)
    .output(PlatformSchema),
  putDcimPlatforms: oc
    .route({ method: 'PUT', path: '/dcim/platforms/', tags: ['dcim'] })
    .input(WritablePlatformSchema)
    .output(PlatformSchema),
  deleteDcimPlatforms: oc.route({
    method: 'DELETE',
    path: '/dcim/platforms/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimPlatforms: oc
    .route({ method: 'PATCH', path: '/dcim/platforms/', tags: ['dcim'] })
    .input(WritablePlatformSchema)
    .output(PlatformSchema),
  getDcimPlatformsId: oc
    .route({ method: 'GET', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PlatformSchema),
  putDcimPlatformsId: oc
    .route({ method: 'PUT', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        manufacturer: z
          .int()
          .nullable()
          .meta({
            description: 'Optionally limit this platform to devices of a certain manufacturer',
          })
          .exactOptional(),
        name: z.string().min(1).max(100),
        napalm_args: z
          .object({})
          .nullable()
          .meta({
            description:
              'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
          })
          .exactOptional(),
        napalm_driver: z
          .string()
          .max(50)
          .meta({
            description: 'The name of the NAPALM driver to use when interacting with devices',
          })
          .exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PlatformSchema),
  deleteDcimPlatformsId: oc
    .route({ method: 'DELETE', path: '/dcim/platforms/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimPlatformsId: oc
    .route({ method: 'PATCH', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        manufacturer: z
          .int()
          .nullable()
          .meta({
            description: 'Optionally limit this platform to devices of a certain manufacturer',
          })
          .exactOptional(),
        name: z.string().min(1).max(100),
        napalm_args: z
          .object({})
          .nullable()
          .meta({
            description:
              'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
          })
          .exactOptional(),
        napalm_driver: z
          .string()
          .max(50)
          .meta({
            description: 'The name of the NAPALM driver to use when interacting with devices',
          })
          .exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PlatformSchema),
  getDcimPowerFeeds: oc
    .route({ method: 'GET', path: '/dcim/power-feeds/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
        supply: z.string().exactOptional(),
        phase: z.string().exactOptional(),
        voltage: z.string().exactOptional(),
        amperage: z.string().exactOptional(),
        max_utilization: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        connected: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        power_panel_id: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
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
        status__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        supply__n: z.string().exactOptional(),
        phase__n: z.string().exactOptional(),
        voltage__n: z.string().exactOptional(),
        voltage__lte: z.string().exactOptional(),
        voltage__lt: z.string().exactOptional(),
        voltage__gte: z.string().exactOptional(),
        voltage__gt: z.string().exactOptional(),
        amperage__n: z.string().exactOptional(),
        amperage__lte: z.string().exactOptional(),
        amperage__lt: z.string().exactOptional(),
        amperage__gte: z.string().exactOptional(),
        amperage__gt: z.string().exactOptional(),
        max_utilization__n: z.string().exactOptional(),
        max_utilization__lte: z.string().exactOptional(),
        max_utilization__lt: z.string().exactOptional(),
        max_utilization__gte: z.string().exactOptional(),
        max_utilization__gt: z.string().exactOptional(),
        cable_end__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        power_panel_id__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(PowerFeedSchema),
      }),
    ),
  postDcimPowerFeeds: oc
    .route({ method: 'POST', path: '/dcim/power-feeds/', tags: ['dcim'], successStatus: 201 })
    .input(WritablePowerFeedSchema)
    .output(PowerFeedSchema),
  putDcimPowerFeeds: oc
    .route({ method: 'PUT', path: '/dcim/power-feeds/', tags: ['dcim'] })
    .input(WritablePowerFeedSchema)
    .output(PowerFeedSchema),
  deleteDcimPowerFeeds: oc.route({
    method: 'DELETE',
    path: '/dcim/power-feeds/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimPowerFeeds: oc
    .route({ method: 'PATCH', path: '/dcim/power-feeds/', tags: ['dcim'] })
    .input(WritablePowerFeedSchema)
    .output(PowerFeedSchema),
  getDcimPowerFeedsId: oc
    .route({ method: 'GET', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PowerFeedSchema),
  putDcimPowerFeedsId: oc
    .route({ method: 'PUT', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        amperage: z.int().min(1).max(32767).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        connected_endpoints: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
        connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        max_utilization: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum permissible draw (percentage)' })
          .exactOptional(),
        name: z.string().min(1).max(100),
        phase: z.enum(['single-phase', 'three-phase']).exactOptional(),
        power_panel: z.int(),
        rack: z.int().nullable().exactOptional(),
        status: z.enum(['offline', 'active', 'planned', 'failed']).exactOptional(),
        supply: z.enum(['ac', 'dc']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z.enum(['primary', 'redundant']).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        voltage: z.int().min(-32768).max(32767).exactOptional(),
      }),
    )
    .output(PowerFeedSchema),
  deleteDcimPowerFeedsId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/power-feeds/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimPowerFeedsId: oc
    .route({ method: 'PATCH', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        amperage: z.int().min(1).max(32767).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        connected_endpoints: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
        connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        max_utilization: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum permissible draw (percentage)' })
          .exactOptional(),
        name: z.string().min(1).max(100),
        phase: z.enum(['single-phase', 'three-phase']).exactOptional(),
        power_panel: z.int(),
        rack: z.int().nullable().exactOptional(),
        status: z.enum(['offline', 'active', 'planned', 'failed']).exactOptional(),
        supply: z.enum(['ac', 'dc']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z.enum(['primary', 'redundant']).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        voltage: z.int().min(-32768).max(32767).exactOptional(),
      }),
    )
    .output(PowerFeedSchema),
  getDcimPowerFeedsIdTrace: oc
    .route({
      method: 'GET',
      path: '/dcim/power-feeds/{id}/trace/',
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PowerFeedSchema),
  getDcimPowerOutletTemplates: oc
    .route({ method: 'GET', path: '/dcim/power-outlet-templates/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        feed_leg: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
        feed_leg__n: z.string().exactOptional(),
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
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(PowerOutletTemplateSchema),
      }),
    ),
  postDcimPowerOutletTemplates: oc
    .route({
      method: 'POST',
      path: '/dcim/power-outlet-templates/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(WritablePowerOutletTemplateSchema)
    .output(PowerOutletTemplateSchema),
  putDcimPowerOutletTemplates: oc
    .route({ method: 'PUT', path: '/dcim/power-outlet-templates/', tags: ['dcim'] })
    .input(WritablePowerOutletTemplateSchema)
    .output(PowerOutletTemplateSchema),
  deleteDcimPowerOutletTemplates: oc.route({
    method: 'DELETE',
    path: '/dcim/power-outlet-templates/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimPowerOutletTemplates: oc
    .route({ method: 'PATCH', path: '/dcim/power-outlet-templates/', tags: ['dcim'] })
    .input(WritablePowerOutletTemplateSchema)
    .output(PowerOutletTemplateSchema),
  getDcimPowerOutletTemplatesId: oc
    .route({ method: 'GET', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PowerOutletTemplateSchema),
  putDcimPowerOutletTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        feed_leg: z
          .enum(['A', 'B', 'C'])
          .meta({ description: 'Phase (for three-phase feeds)' })
          .exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        power_port: z.int().nullable().exactOptional(),
        type: z
          .enum([
            'iec-60320-c5',
            'iec-60320-c7',
            'iec-60320-c13',
            'iec-60320-c15',
            'iec-60320-c19',
            'iec-60320-c21',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15r',
            'nema-5-15r',
            'nema-5-20r',
            'nema-5-30r',
            'nema-5-50r',
            'nema-6-15r',
            'nema-6-20r',
            'nema-6-30r',
            'nema-6-50r',
            'nema-10-30r',
            'nema-10-50r',
            'nema-14-20r',
            'nema-14-30r',
            'nema-14-50r',
            'nema-14-60r',
            'nema-15-15r',
            'nema-15-20r',
            'nema-15-30r',
            'nema-15-50r',
            'nema-15-60r',
            'nema-l1-15r',
            'nema-l5-15r',
            'nema-l5-20r',
            'nema-l5-30r',
            'nema-l5-50r',
            'nema-l6-15r',
            'nema-l6-20r',
            'nema-l6-30r',
            'nema-l6-50r',
            'nema-l10-30r',
            'nema-l14-20r',
            'nema-l14-30r',
            'nema-l14-50r',
            'nema-l14-60r',
            'nema-l15-20r',
            'nema-l15-30r',
            'nema-l15-50r',
            'nema-l15-60r',
            'nema-l21-20r',
            'nema-l21-30r',
            'nema-l22-30r',
            'CS6360C',
            'CS6364C',
            'CS8164C',
            'CS8264C',
            'CS8364C',
            'CS8464C',
            'ita-e',
            'ita-f',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
            'ita-multistandard',
            'usb-a',
            'usb-micro-b',
            'usb-c',
            'dc-terminal',
            'hdot-cx',
            'saf-d-grid',
            'neutrik-powercon-20a',
            'neutrik-powercon-32a',
            'neutrik-powercon-true1',
            'neutrik-powercon-true1-top',
            'ubiquiti-smartpower',
            'hardwired',
            'other',
          ])
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PowerOutletTemplateSchema),
  deleteDcimPowerOutletTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/power-outlet-templates/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimPowerOutletTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        feed_leg: z
          .enum(['A', 'B', 'C'])
          .meta({ description: 'Phase (for three-phase feeds)' })
          .exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        power_port: z.int().nullable().exactOptional(),
        type: z
          .enum([
            'iec-60320-c5',
            'iec-60320-c7',
            'iec-60320-c13',
            'iec-60320-c15',
            'iec-60320-c19',
            'iec-60320-c21',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15r',
            'nema-5-15r',
            'nema-5-20r',
            'nema-5-30r',
            'nema-5-50r',
            'nema-6-15r',
            'nema-6-20r',
            'nema-6-30r',
            'nema-6-50r',
            'nema-10-30r',
            'nema-10-50r',
            'nema-14-20r',
            'nema-14-30r',
            'nema-14-50r',
            'nema-14-60r',
            'nema-15-15r',
            'nema-15-20r',
            'nema-15-30r',
            'nema-15-50r',
            'nema-15-60r',
            'nema-l1-15r',
            'nema-l5-15r',
            'nema-l5-20r',
            'nema-l5-30r',
            'nema-l5-50r',
            'nema-l6-15r',
            'nema-l6-20r',
            'nema-l6-30r',
            'nema-l6-50r',
            'nema-l10-30r',
            'nema-l14-20r',
            'nema-l14-30r',
            'nema-l14-50r',
            'nema-l14-60r',
            'nema-l15-20r',
            'nema-l15-30r',
            'nema-l15-50r',
            'nema-l15-60r',
            'nema-l21-20r',
            'nema-l21-30r',
            'nema-l22-30r',
            'CS6360C',
            'CS6364C',
            'CS8164C',
            'CS8264C',
            'CS8364C',
            'CS8464C',
            'ita-e',
            'ita-f',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
            'ita-multistandard',
            'usb-a',
            'usb-micro-b',
            'usb-c',
            'dc-terminal',
            'hdot-cx',
            'saf-d-grid',
            'neutrik-powercon-20a',
            'neutrik-powercon-32a',
            'neutrik-powercon-true1',
            'neutrik-powercon-true1-top',
            'ubiquiti-smartpower',
            'hardwired',
            'other',
          ])
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PowerOutletTemplateSchema),
  getDcimPowerOutlets: oc
    .route({ method: 'GET', path: '/dcim/power-outlets/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        feed_leg: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        connected: z.string().exactOptional(),
        type: z.string().exactOptional(),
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
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        feed_leg__n: z.string().exactOptional(),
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
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(PowerOutletSchema),
      }),
    ),
  postDcimPowerOutlets: oc
    .route({ method: 'POST', path: '/dcim/power-outlets/', tags: ['dcim'], successStatus: 201 })
    .input(WritablePowerOutletSchema)
    .output(PowerOutletSchema),
  putDcimPowerOutlets: oc
    .route({ method: 'PUT', path: '/dcim/power-outlets/', tags: ['dcim'] })
    .input(WritablePowerOutletSchema)
    .output(PowerOutletSchema),
  deleteDcimPowerOutlets: oc.route({
    method: 'DELETE',
    path: '/dcim/power-outlets/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimPowerOutlets: oc
    .route({ method: 'PATCH', path: '/dcim/power-outlets/', tags: ['dcim'] })
    .input(WritablePowerOutletSchema)
    .output(PowerOutletSchema),
  getDcimPowerOutletsId: oc
    .route({ method: 'GET', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PowerOutletSchema),
  putDcimPowerOutletsId: oc
    .route({ method: 'PUT', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        connected_endpoints: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
        connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        feed_leg: z
          .enum(['A', 'B', 'C'])
          .meta({ description: 'Phase (for three-phase feeds)' })
          .exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        module: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        power_port: z.int().nullable().exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z
          .enum([
            'iec-60320-c5',
            'iec-60320-c7',
            'iec-60320-c13',
            'iec-60320-c15',
            'iec-60320-c19',
            'iec-60320-c21',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15r',
            'nema-5-15r',
            'nema-5-20r',
            'nema-5-30r',
            'nema-5-50r',
            'nema-6-15r',
            'nema-6-20r',
            'nema-6-30r',
            'nema-6-50r',
            'nema-10-30r',
            'nema-10-50r',
            'nema-14-20r',
            'nema-14-30r',
            'nema-14-50r',
            'nema-14-60r',
            'nema-15-15r',
            'nema-15-20r',
            'nema-15-30r',
            'nema-15-50r',
            'nema-15-60r',
            'nema-l1-15r',
            'nema-l5-15r',
            'nema-l5-20r',
            'nema-l5-30r',
            'nema-l5-50r',
            'nema-l6-15r',
            'nema-l6-20r',
            'nema-l6-30r',
            'nema-l6-50r',
            'nema-l10-30r',
            'nema-l14-20r',
            'nema-l14-30r',
            'nema-l14-50r',
            'nema-l14-60r',
            'nema-l15-20r',
            'nema-l15-30r',
            'nema-l15-50r',
            'nema-l15-60r',
            'nema-l21-20r',
            'nema-l21-30r',
            'nema-l22-30r',
            'CS6360C',
            'CS6364C',
            'CS8164C',
            'CS8264C',
            'CS8364C',
            'CS8464C',
            'ita-e',
            'ita-f',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
            'ita-multistandard',
            'usb-a',
            'usb-micro-b',
            'usb-c',
            'dc-terminal',
            'hdot-cx',
            'saf-d-grid',
            'neutrik-powercon-20a',
            'neutrik-powercon-32a',
            'neutrik-powercon-true1',
            'neutrik-powercon-true1-top',
            'ubiquiti-smartpower',
            'hardwired',
            'other',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PowerOutletSchema),
  deleteDcimPowerOutletsId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/power-outlets/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimPowerOutletsId: oc
    .route({ method: 'PATCH', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        connected_endpoints: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
        connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        feed_leg: z
          .enum(['A', 'B', 'C'])
          .meta({ description: 'Phase (for three-phase feeds)' })
          .exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        module: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        power_port: z.int().nullable().exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z
          .enum([
            'iec-60320-c5',
            'iec-60320-c7',
            'iec-60320-c13',
            'iec-60320-c15',
            'iec-60320-c19',
            'iec-60320-c21',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15r',
            'nema-5-15r',
            'nema-5-20r',
            'nema-5-30r',
            'nema-5-50r',
            'nema-6-15r',
            'nema-6-20r',
            'nema-6-30r',
            'nema-6-50r',
            'nema-10-30r',
            'nema-10-50r',
            'nema-14-20r',
            'nema-14-30r',
            'nema-14-50r',
            'nema-14-60r',
            'nema-15-15r',
            'nema-15-20r',
            'nema-15-30r',
            'nema-15-50r',
            'nema-15-60r',
            'nema-l1-15r',
            'nema-l5-15r',
            'nema-l5-20r',
            'nema-l5-30r',
            'nema-l5-50r',
            'nema-l6-15r',
            'nema-l6-20r',
            'nema-l6-30r',
            'nema-l6-50r',
            'nema-l10-30r',
            'nema-l14-20r',
            'nema-l14-30r',
            'nema-l14-50r',
            'nema-l14-60r',
            'nema-l15-20r',
            'nema-l15-30r',
            'nema-l15-50r',
            'nema-l15-60r',
            'nema-l21-20r',
            'nema-l21-30r',
            'nema-l22-30r',
            'CS6360C',
            'CS6364C',
            'CS8164C',
            'CS8264C',
            'CS8364C',
            'CS8464C',
            'ita-e',
            'ita-f',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
            'ita-multistandard',
            'usb-a',
            'usb-micro-b',
            'usb-c',
            'dc-terminal',
            'hdot-cx',
            'saf-d-grid',
            'neutrik-powercon-20a',
            'neutrik-powercon-32a',
            'neutrik-powercon-true1',
            'neutrik-powercon-true1-top',
            'ubiquiti-smartpower',
            'hardwired',
            'other',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PowerOutletSchema),
  getDcimPowerOutletsIdTrace: oc
    .route({
      method: 'GET',
      path: '/dcim/power-outlets/{id}/trace/',
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PowerOutletSchema),
  getDcimPowerPanels: oc
    .route({ method: 'GET', path: '/dcim/power-panels/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(PowerPanelSchema),
      }),
    ),
  postDcimPowerPanels: oc
    .route({ method: 'POST', path: '/dcim/power-panels/', tags: ['dcim'], successStatus: 201 })
    .input(WritablePowerPanelSchema)
    .output(PowerPanelSchema),
  putDcimPowerPanels: oc
    .route({ method: 'PUT', path: '/dcim/power-panels/', tags: ['dcim'] })
    .input(WritablePowerPanelSchema)
    .output(PowerPanelSchema),
  deleteDcimPowerPanels: oc.route({
    method: 'DELETE',
    path: '/dcim/power-panels/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimPowerPanels: oc
    .route({ method: 'PATCH', path: '/dcim/power-panels/', tags: ['dcim'] })
    .input(WritablePowerPanelSchema)
    .output(PowerPanelSchema),
  getDcimPowerPanelsId: oc
    .route({ method: 'GET', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PowerPanelSchema),
  putDcimPowerPanelsId: oc
    .route({ method: 'PUT', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        location: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(100),
        powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
        site: z.int(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PowerPanelSchema),
  deleteDcimPowerPanelsId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/power-panels/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimPowerPanelsId: oc
    .route({ method: 'PATCH', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        location: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(100),
        powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
        site: z.int(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PowerPanelSchema),
  getDcimPowerPortTemplates: oc
    .route({ method: 'GET', path: '/dcim/power-port-templates/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        maximum_draw: z.string().exactOptional(),
        allocated_draw: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
        maximum_draw__n: z.string().exactOptional(),
        maximum_draw__lte: z.string().exactOptional(),
        maximum_draw__lt: z.string().exactOptional(),
        maximum_draw__gte: z.string().exactOptional(),
        maximum_draw__gt: z.string().exactOptional(),
        allocated_draw__n: z.string().exactOptional(),
        allocated_draw__lte: z.string().exactOptional(),
        allocated_draw__lt: z.string().exactOptional(),
        allocated_draw__gte: z.string().exactOptional(),
        allocated_draw__gt: z.string().exactOptional(),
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
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(PowerPortTemplateSchema),
      }),
    ),
  postDcimPowerPortTemplates: oc
    .route({
      method: 'POST',
      path: '/dcim/power-port-templates/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(WritablePowerPortTemplateSchema)
    .output(PowerPortTemplateSchema),
  putDcimPowerPortTemplates: oc
    .route({ method: 'PUT', path: '/dcim/power-port-templates/', tags: ['dcim'] })
    .input(WritablePowerPortTemplateSchema)
    .output(PowerPortTemplateSchema),
  deleteDcimPowerPortTemplates: oc.route({
    method: 'DELETE',
    path: '/dcim/power-port-templates/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimPowerPortTemplates: oc
    .route({ method: 'PATCH', path: '/dcim/power-port-templates/', tags: ['dcim'] })
    .input(WritablePowerPortTemplateSchema)
    .output(PowerPortTemplateSchema),
  getDcimPowerPortTemplatesId: oc
    .route({ method: 'GET', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PowerPortTemplateSchema),
  putDcimPowerPortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        allocated_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Allocated power draw (watts)' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        maximum_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Maximum power draw (watts)' })
          .exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        type: z
          .enum([
            'iec-60320-c6',
            'iec-60320-c8',
            'iec-60320-c14',
            'iec-60320-c16',
            'iec-60320-c20',
            'iec-60320-c22',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15p',
            'nema-5-15p',
            'nema-5-20p',
            'nema-5-30p',
            'nema-5-50p',
            'nema-6-15p',
            'nema-6-20p',
            'nema-6-30p',
            'nema-6-50p',
            'nema-10-30p',
            'nema-10-50p',
            'nema-14-20p',
            'nema-14-30p',
            'nema-14-50p',
            'nema-14-60p',
            'nema-15-15p',
            'nema-15-20p',
            'nema-15-30p',
            'nema-15-50p',
            'nema-15-60p',
            'nema-l1-15p',
            'nema-l5-15p',
            'nema-l5-20p',
            'nema-l5-30p',
            'nema-l5-50p',
            'nema-l6-15p',
            'nema-l6-20p',
            'nema-l6-30p',
            'nema-l6-50p',
            'nema-l10-30p',
            'nema-l14-20p',
            'nema-l14-30p',
            'nema-l14-50p',
            'nema-l14-60p',
            'nema-l15-20p',
            'nema-l15-30p',
            'nema-l15-50p',
            'nema-l15-60p',
            'nema-l21-20p',
            'nema-l21-30p',
            'nema-l22-30p',
            'cs6361c',
            'cs6365c',
            'cs8165c',
            'cs8265c',
            'cs8365c',
            'cs8465c',
            'ita-c',
            'ita-e',
            'ita-f',
            'ita-ef',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'usb-3-b',
            'usb-3-micro-b',
            'dc-terminal',
            'saf-d-grid',
            'neutrik-powercon-20',
            'neutrik-powercon-32',
            'neutrik-powercon-true1',
            'neutrik-powercon-true1-top',
            'ubiquiti-smartpower',
            'hardwired',
            'other',
          ])
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PowerPortTemplateSchema),
  deleteDcimPowerPortTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/power-port-templates/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimPowerPortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        allocated_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Allocated power draw (watts)' })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        maximum_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Maximum power draw (watts)' })
          .exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        type: z
          .enum([
            'iec-60320-c6',
            'iec-60320-c8',
            'iec-60320-c14',
            'iec-60320-c16',
            'iec-60320-c20',
            'iec-60320-c22',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15p',
            'nema-5-15p',
            'nema-5-20p',
            'nema-5-30p',
            'nema-5-50p',
            'nema-6-15p',
            'nema-6-20p',
            'nema-6-30p',
            'nema-6-50p',
            'nema-10-30p',
            'nema-10-50p',
            'nema-14-20p',
            'nema-14-30p',
            'nema-14-50p',
            'nema-14-60p',
            'nema-15-15p',
            'nema-15-20p',
            'nema-15-30p',
            'nema-15-50p',
            'nema-15-60p',
            'nema-l1-15p',
            'nema-l5-15p',
            'nema-l5-20p',
            'nema-l5-30p',
            'nema-l5-50p',
            'nema-l6-15p',
            'nema-l6-20p',
            'nema-l6-30p',
            'nema-l6-50p',
            'nema-l10-30p',
            'nema-l14-20p',
            'nema-l14-30p',
            'nema-l14-50p',
            'nema-l14-60p',
            'nema-l15-20p',
            'nema-l15-30p',
            'nema-l15-50p',
            'nema-l15-60p',
            'nema-l21-20p',
            'nema-l21-30p',
            'nema-l22-30p',
            'cs6361c',
            'cs6365c',
            'cs8165c',
            'cs8265c',
            'cs8365c',
            'cs8465c',
            'ita-c',
            'ita-e',
            'ita-f',
            'ita-ef',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'usb-3-b',
            'usb-3-micro-b',
            'dc-terminal',
            'saf-d-grid',
            'neutrik-powercon-20',
            'neutrik-powercon-32',
            'neutrik-powercon-true1',
            'neutrik-powercon-true1-top',
            'ubiquiti-smartpower',
            'hardwired',
            'other',
          ])
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PowerPortTemplateSchema),
  getDcimPowerPorts: oc
    .route({ method: 'GET', path: '/dcim/power-ports/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        maximum_draw: z.string().exactOptional(),
        allocated_draw: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        connected: z.string().exactOptional(),
        type: z.string().exactOptional(),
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
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        maximum_draw__n: z.string().exactOptional(),
        maximum_draw__lte: z.string().exactOptional(),
        maximum_draw__lt: z.string().exactOptional(),
        maximum_draw__gte: z.string().exactOptional(),
        maximum_draw__gt: z.string().exactOptional(),
        allocated_draw__n: z.string().exactOptional(),
        allocated_draw__lte: z.string().exactOptional(),
        allocated_draw__lt: z.string().exactOptional(),
        allocated_draw__gte: z.string().exactOptional(),
        allocated_draw__gt: z.string().exactOptional(),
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
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(PowerPortSchema),
      }),
    ),
  postDcimPowerPorts: oc
    .route({ method: 'POST', path: '/dcim/power-ports/', tags: ['dcim'], successStatus: 201 })
    .input(WritablePowerPortSchema)
    .output(PowerPortSchema),
  putDcimPowerPorts: oc
    .route({ method: 'PUT', path: '/dcim/power-ports/', tags: ['dcim'] })
    .input(WritablePowerPortSchema)
    .output(PowerPortSchema),
  deleteDcimPowerPorts: oc.route({
    method: 'DELETE',
    path: '/dcim/power-ports/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimPowerPorts: oc
    .route({ method: 'PATCH', path: '/dcim/power-ports/', tags: ['dcim'] })
    .input(WritablePowerPortSchema)
    .output(PowerPortSchema),
  getDcimPowerPortsId: oc
    .route({ method: 'GET', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PowerPortSchema),
  putDcimPowerPortsId: oc
    .route({ method: 'PUT', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        allocated_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Allocated power draw (watts)' })
          .exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        connected_endpoints: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
        connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        maximum_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Maximum power draw (watts)' })
          .exactOptional(),
        module: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z
          .enum([
            'iec-60320-c6',
            'iec-60320-c8',
            'iec-60320-c14',
            'iec-60320-c16',
            'iec-60320-c20',
            'iec-60320-c22',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15p',
            'nema-5-15p',
            'nema-5-20p',
            'nema-5-30p',
            'nema-5-50p',
            'nema-6-15p',
            'nema-6-20p',
            'nema-6-30p',
            'nema-6-50p',
            'nema-10-30p',
            'nema-10-50p',
            'nema-14-20p',
            'nema-14-30p',
            'nema-14-50p',
            'nema-14-60p',
            'nema-15-15p',
            'nema-15-20p',
            'nema-15-30p',
            'nema-15-50p',
            'nema-15-60p',
            'nema-l1-15p',
            'nema-l5-15p',
            'nema-l5-20p',
            'nema-l5-30p',
            'nema-l5-50p',
            'nema-l6-15p',
            'nema-l6-20p',
            'nema-l6-30p',
            'nema-l6-50p',
            'nema-l10-30p',
            'nema-l14-20p',
            'nema-l14-30p',
            'nema-l14-50p',
            'nema-l14-60p',
            'nema-l15-20p',
            'nema-l15-30p',
            'nema-l15-50p',
            'nema-l15-60p',
            'nema-l21-20p',
            'nema-l21-30p',
            'nema-l22-30p',
            'cs6361c',
            'cs6365c',
            'cs8165c',
            'cs8265c',
            'cs8365c',
            'cs8465c',
            'ita-c',
            'ita-e',
            'ita-f',
            'ita-ef',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'usb-3-b',
            'usb-3-micro-b',
            'dc-terminal',
            'saf-d-grid',
            'neutrik-powercon-20',
            'neutrik-powercon-32',
            'neutrik-powercon-true1',
            'neutrik-powercon-true1-top',
            'ubiquiti-smartpower',
            'hardwired',
            'other',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PowerPortSchema),
  deleteDcimPowerPortsId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/power-ports/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimPowerPortsId: oc
    .route({ method: 'PATCH', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        allocated_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Allocated power draw (watts)' })
          .exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        connected_endpoints: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoints_reachable: z.boolean().meta({ readOnly: true }).exactOptional(),
        connected_endpoints_type: z.string().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        maximum_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Maximum power draw (watts)' })
          .exactOptional(),
        module: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z
          .enum([
            'iec-60320-c6',
            'iec-60320-c8',
            'iec-60320-c14',
            'iec-60320-c16',
            'iec-60320-c20',
            'iec-60320-c22',
            'iec-60309-p-n-e-4h',
            'iec-60309-p-n-e-6h',
            'iec-60309-p-n-e-9h',
            'iec-60309-2p-e-4h',
            'iec-60309-2p-e-6h',
            'iec-60309-2p-e-9h',
            'iec-60309-3p-e-4h',
            'iec-60309-3p-e-6h',
            'iec-60309-3p-e-9h',
            'iec-60309-3p-n-e-4h',
            'iec-60309-3p-n-e-6h',
            'iec-60309-3p-n-e-9h',
            'nema-1-15p',
            'nema-5-15p',
            'nema-5-20p',
            'nema-5-30p',
            'nema-5-50p',
            'nema-6-15p',
            'nema-6-20p',
            'nema-6-30p',
            'nema-6-50p',
            'nema-10-30p',
            'nema-10-50p',
            'nema-14-20p',
            'nema-14-30p',
            'nema-14-50p',
            'nema-14-60p',
            'nema-15-15p',
            'nema-15-20p',
            'nema-15-30p',
            'nema-15-50p',
            'nema-15-60p',
            'nema-l1-15p',
            'nema-l5-15p',
            'nema-l5-20p',
            'nema-l5-30p',
            'nema-l5-50p',
            'nema-l6-15p',
            'nema-l6-20p',
            'nema-l6-30p',
            'nema-l6-50p',
            'nema-l10-30p',
            'nema-l14-20p',
            'nema-l14-30p',
            'nema-l14-50p',
            'nema-l14-60p',
            'nema-l15-20p',
            'nema-l15-30p',
            'nema-l15-50p',
            'nema-l15-60p',
            'nema-l21-20p',
            'nema-l21-30p',
            'nema-l22-30p',
            'cs6361c',
            'cs6365c',
            'cs8165c',
            'cs8265c',
            'cs8365c',
            'cs8465c',
            'ita-c',
            'ita-e',
            'ita-f',
            'ita-ef',
            'ita-g',
            'ita-h',
            'ita-i',
            'ita-j',
            'ita-k',
            'ita-l',
            'ita-m',
            'ita-n',
            'ita-o',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'usb-micro-ab',
            'usb-3-b',
            'usb-3-micro-b',
            'dc-terminal',
            'saf-d-grid',
            'neutrik-powercon-20',
            'neutrik-powercon-32',
            'neutrik-powercon-true1',
            'neutrik-powercon-true1-top',
            'ubiquiti-smartpower',
            'hardwired',
            'other',
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PowerPortSchema),
  getDcimPowerPortsIdTrace: oc
    .route({
      method: 'GET',
      path: '/dcim/power-ports/{id}/trace/',
      tags: ['dcim'],
      description:
        'Trace a complete cable path and return each segment as a three-tuple of (termination, cable, termination).',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PowerPortSchema),
  getDcimRackReservations: oc
    .route({ method: 'GET', path: '/dcim/rack-reservations/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        description: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        user: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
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
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        user_id__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(RackReservationSchema),
      }),
    ),
  postDcimRackReservations: oc
    .route({ method: 'POST', path: '/dcim/rack-reservations/', tags: ['dcim'], successStatus: 201 })
    .input(WritableRackReservationSchema)
    .output(RackReservationSchema),
  putDcimRackReservations: oc
    .route({ method: 'PUT', path: '/dcim/rack-reservations/', tags: ['dcim'] })
    .input(WritableRackReservationSchema)
    .output(RackReservationSchema),
  deleteDcimRackReservations: oc.route({
    method: 'DELETE',
    path: '/dcim/rack-reservations/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimRackReservations: oc
    .route({ method: 'PATCH', path: '/dcim/rack-reservations/', tags: ['dcim'] })
    .input(WritableRackReservationSchema)
    .output(RackReservationSchema),
  getDcimRackReservationsId: oc
    .route({ method: 'GET', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RackReservationSchema),
  putDcimRackReservationsId: oc
    .route({ method: 'PUT', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().min(1).max(200),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        rack: z.int(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        units: z.array(z.int().min(0).max(32767)),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user: z.int(),
      }),
    )
    .output(RackReservationSchema),
  deleteDcimRackReservationsId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/rack-reservations/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimRackReservationsId: oc
    .route({ method: 'PATCH', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().min(1).max(200),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        rack: z.int(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        units: z.array(z.int().min(0).max(32767)),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user: z.int(),
      }),
    )
    .output(RackReservationSchema),
  getDcimRackRoles: oc
    .route({ method: 'GET', path: '/dcim/rack-roles/', tags: ['dcim'] })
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
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(RackRoleSchema),
      }),
    ),
  postDcimRackRoles: oc
    .route({ method: 'POST', path: '/dcim/rack-roles/', tags: ['dcim'], successStatus: 201 })
    .input(RackRoleSchema)
    .output(RackRoleSchema),
  putDcimRackRoles: oc
    .route({ method: 'PUT', path: '/dcim/rack-roles/', tags: ['dcim'] })
    .input(RackRoleSchema)
    .output(RackRoleSchema),
  deleteDcimRackRoles: oc.route({
    method: 'DELETE',
    path: '/dcim/rack-roles/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimRackRoles: oc
    .route({ method: 'PATCH', path: '/dcim/rack-roles/', tags: ['dcim'] })
    .input(RackRoleSchema)
    .output(RackRoleSchema),
  getDcimRackRolesId: oc
    .route({ method: 'GET', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RackRoleSchema),
  putDcimRackRolesId: oc
    .route({ method: 'PUT', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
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
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RackRoleSchema),
  deleteDcimRackRolesId: oc
    .route({ method: 'DELETE', path: '/dcim/rack-roles/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimRackRolesId: oc
    .route({ method: 'PATCH', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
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
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RackRoleSchema),
  getDcimRacks: oc
    .route({ method: 'GET', path: '/dcim/racks/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        facility_id: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        u_height: z.string().exactOptional(),
        desc_units: z.string().exactOptional(),
        outer_width: z.string().exactOptional(),
        outer_depth: z.string().exactOptional(),
        outer_unit: z.string().exactOptional(),
        mounting_depth: z.string().exactOptional(),
        weight: z.string().exactOptional(),
        max_weight: z.string().exactOptional(),
        weight_unit: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
        width: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        serial: z.string().exactOptional(),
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
        facility_id__n: z.string().exactOptional(),
        facility_id__ic: z.string().exactOptional(),
        facility_id__nic: z.string().exactOptional(),
        facility_id__iew: z.string().exactOptional(),
        facility_id__niew: z.string().exactOptional(),
        facility_id__isw: z.string().exactOptional(),
        facility_id__nisw: z.string().exactOptional(),
        facility_id__ie: z.string().exactOptional(),
        facility_id__nie: z.string().exactOptional(),
        facility_id__empty: z.string().exactOptional(),
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        asset_tag__empty: z.string().exactOptional(),
        u_height__n: z.string().exactOptional(),
        u_height__lte: z.string().exactOptional(),
        u_height__lt: z.string().exactOptional(),
        u_height__gte: z.string().exactOptional(),
        u_height__gt: z.string().exactOptional(),
        outer_width__n: z.string().exactOptional(),
        outer_width__lte: z.string().exactOptional(),
        outer_width__lt: z.string().exactOptional(),
        outer_width__gte: z.string().exactOptional(),
        outer_width__gt: z.string().exactOptional(),
        outer_depth__n: z.string().exactOptional(),
        outer_depth__lte: z.string().exactOptional(),
        outer_depth__lt: z.string().exactOptional(),
        outer_depth__gte: z.string().exactOptional(),
        outer_depth__gt: z.string().exactOptional(),
        outer_unit__n: z.string().exactOptional(),
        mounting_depth__n: z.string().exactOptional(),
        mounting_depth__lte: z.string().exactOptional(),
        mounting_depth__lt: z.string().exactOptional(),
        mounting_depth__gte: z.string().exactOptional(),
        mounting_depth__gt: z.string().exactOptional(),
        weight__n: z.string().exactOptional(),
        weight__lte: z.string().exactOptional(),
        weight__lt: z.string().exactOptional(),
        weight__gte: z.string().exactOptional(),
        weight__gt: z.string().exactOptional(),
        max_weight__n: z.string().exactOptional(),
        max_weight__lte: z.string().exactOptional(),
        max_weight__lt: z.string().exactOptional(),
        max_weight__gte: z.string().exactOptional(),
        max_weight__gt: z.string().exactOptional(),
        weight_unit__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        width__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        serial__n: z.string().exactOptional(),
        serial__ic: z.string().exactOptional(),
        serial__nic: z.string().exactOptional(),
        serial__iew: z.string().exactOptional(),
        serial__niew: z.string().exactOptional(),
        serial__isw: z.string().exactOptional(),
        serial__nisw: z.string().exactOptional(),
        serial__ie: z.string().exactOptional(),
        serial__nie: z.string().exactOptional(),
        serial__empty: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(RackSchema),
      }),
    ),
  postDcimRacks: oc
    .route({ method: 'POST', path: '/dcim/racks/', tags: ['dcim'], successStatus: 201 })
    .input(WritableRackSchema)
    .output(RackSchema),
  putDcimRacks: oc
    .route({ method: 'PUT', path: '/dcim/racks/', tags: ['dcim'] })
    .input(WritableRackSchema)
    .output(RackSchema),
  deleteDcimRacks: oc.route({
    method: 'DELETE',
    path: '/dcim/racks/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimRacks: oc
    .route({ method: 'PATCH', path: '/dcim/racks/', tags: ['dcim'] })
    .input(WritableRackSchema)
    .output(RackSchema),
  getDcimRacksId: oc
    .route({ method: 'GET', path: '/dcim/racks/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RackSchema),
  putDcimRacksId: oc
    .route({ method: 'PUT', path: '/dcim/racks/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this rack' })
          .exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        desc_units: z
          .boolean()
          .meta({ description: 'Units are numbered top-to-bottom' })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        facility_id: z.string().max(50).nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        location: z.int().nullable().exactOptional(),
        max_weight: z
          .int()
          .min(0)
          .max(2147483647)
          .nullable()
          .meta({ description: 'Maximum load capacity for the rack' })
          .exactOptional(),
        mounting_depth: z
          .int()
          .min(0)
          .max(32767)
          .nullable()
          .meta({
            description:
              'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
          })
          .exactOptional(),
        name: z.string().min(1).max(100),
        outer_depth: z
          .int()
          .min(0)
          .max(32767)
          .nullable()
          .meta({ description: 'Outer dimension of rack (depth)' })
          .exactOptional(),
        outer_unit: z.enum(['mm', 'in']).exactOptional(),
        outer_width: z
          .int()
          .min(0)
          .max(32767)
          .nullable()
          .meta({ description: 'Outer dimension of rack (width)' })
          .exactOptional(),
        powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
        role: z.int().nullable().meta({ description: 'Functional role' }).exactOptional(),
        serial: z.string().max(50).exactOptional(),
        site: z.int(),
        status: z
          .enum(['reserved', 'available', 'planned', 'active', 'deprecated'])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z
          .enum([
            '2-post-frame',
            '4-post-frame',
            '4-post-cabinet',
            'wall-frame',
            'wall-frame-vertical',
            'wall-cabinet',
            'wall-cabinet-vertical',
          ])
          .exactOptional(),
        u_height: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Height in rack units' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        weight: z.number().nullable().exactOptional(),
        weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
        width: z
          .union([z.literal(10), z.literal(19), z.literal(21), z.literal(23)])
          .meta({ description: 'Rail-to-rail width' })
          .exactOptional(),
      }),
    )
    .output(RackSchema),
  deleteDcimRacksId: oc
    .route({ method: 'DELETE', path: '/dcim/racks/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimRacksId: oc
    .route({ method: 'PATCH', path: '/dcim/racks/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this rack' })
          .exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        desc_units: z
          .boolean()
          .meta({ description: 'Units are numbered top-to-bottom' })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        facility_id: z.string().max(50).nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        location: z.int().nullable().exactOptional(),
        max_weight: z
          .int()
          .min(0)
          .max(2147483647)
          .nullable()
          .meta({ description: 'Maximum load capacity for the rack' })
          .exactOptional(),
        mounting_depth: z
          .int()
          .min(0)
          .max(32767)
          .nullable()
          .meta({
            description:
              'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
          })
          .exactOptional(),
        name: z.string().min(1).max(100),
        outer_depth: z
          .int()
          .min(0)
          .max(32767)
          .nullable()
          .meta({ description: 'Outer dimension of rack (depth)' })
          .exactOptional(),
        outer_unit: z.enum(['mm', 'in']).exactOptional(),
        outer_width: z
          .int()
          .min(0)
          .max(32767)
          .nullable()
          .meta({ description: 'Outer dimension of rack (width)' })
          .exactOptional(),
        powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
        role: z.int().nullable().meta({ description: 'Functional role' }).exactOptional(),
        serial: z.string().max(50).exactOptional(),
        site: z.int(),
        status: z
          .enum(['reserved', 'available', 'planned', 'active', 'deprecated'])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z
          .enum([
            '2-post-frame',
            '4-post-frame',
            '4-post-cabinet',
            'wall-frame',
            'wall-frame-vertical',
            'wall-cabinet',
            'wall-cabinet-vertical',
          ])
          .exactOptional(),
        u_height: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Height in rack units' })
          .exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        weight: z.number().nullable().exactOptional(),
        weight_unit: z.enum(['kg', 'g', 'lb', 'oz']).exactOptional(),
        width: z
          .union([z.literal(10), z.literal(19), z.literal(21), z.literal(23)])
          .meta({ description: 'Rail-to-rail width' })
          .exactOptional(),
      }),
    )
    .output(RackSchema),
  getDcimRacksIdElevation: oc
    .route({
      method: 'GET',
      path: '/dcim/racks/{id}/elevation/',
      tags: ['dcim'],
      description:
        'Rack elevation representing the list of rack units. Also supports rendering the elevation as an SVG.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        q: z.string().min(1).exactOptional(),
        face: z.enum(['front', 'rear']).default('front').exactOptional(),
        render: z.enum(['json', 'svg']).default('json').exactOptional(),
        unit_width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(220)
          .exactOptional(),
        unit_height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(22)
          .exactOptional(),
        legend_width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(30)
          .exactOptional(),
        margin_width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(15)
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        expand_devices: z.stringbool().default(true).exactOptional(),
        include_images: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(z.array(RackUnitSchema)),
  getDcimRearPortTemplates: oc
    .route({ method: 'GET', path: '/dcim/rear-port-templates/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        color: z.string().exactOptional(),
        positions: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        devicetype_id: z.string().exactOptional(),
        moduletype_id: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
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
        positions__n: z.string().exactOptional(),
        positions__lte: z.string().exactOptional(),
        positions__lt: z.string().exactOptional(),
        positions__gte: z.string().exactOptional(),
        positions__gt: z.string().exactOptional(),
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
        devicetype_id__n: z.string().exactOptional(),
        moduletype_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(RearPortTemplateSchema),
      }),
    ),
  postDcimRearPortTemplates: oc
    .route({
      method: 'POST',
      path: '/dcim/rear-port-templates/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(WritableRearPortTemplateSchema)
    .output(RearPortTemplateSchema),
  putDcimRearPortTemplates: oc
    .route({ method: 'PUT', path: '/dcim/rear-port-templates/', tags: ['dcim'] })
    .input(WritableRearPortTemplateSchema)
    .output(RearPortTemplateSchema),
  deleteDcimRearPortTemplates: oc.route({
    method: 'DELETE',
    path: '/dcim/rear-port-templates/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimRearPortTemplates: oc
    .route({ method: 'PATCH', path: '/dcim/rear-port-templates/', tags: ['dcim'] })
    .input(WritableRearPortTemplateSchema)
    .output(RearPortTemplateSchema),
  getDcimRearPortTemplatesId: oc
    .route({ method: 'GET', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RearPortTemplateSchema),
  putDcimRearPortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        positions: z.int().min(1).max(1024).exactOptional(),
        type: z.enum([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RearPortTemplateSchema),
  deleteDcimRearPortTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/rear-port-templates/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimRearPortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_type: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        module_type: z.int().nullable().exactOptional(),
        name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          }),
        positions: z.int().min(1).max(1024).exactOptional(),
        type: z.enum([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RearPortTemplateSchema),
  getDcimRearPorts: oc
    .route({ method: 'GET', path: '/dcim/rear-ports/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        label: z.string().exactOptional(),
        type: z.string().exactOptional(),
        color: z.string().exactOptional(),
        positions: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
        location: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_chassis_id: z.string().exactOptional(),
        virtual_chassis: z.string().exactOptional(),
        module_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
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
        label__n: z.string().exactOptional(),
        label__ic: z.string().exactOptional(),
        label__nic: z.string().exactOptional(),
        label__iew: z.string().exactOptional(),
        label__niew: z.string().exactOptional(),
        label__isw: z.string().exactOptional(),
        label__nisw: z.string().exactOptional(),
        label__ie: z.string().exactOptional(),
        label__nie: z.string().exactOptional(),
        label__empty: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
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
        positions__n: z.string().exactOptional(),
        positions__lte: z.string().exactOptional(),
        positions__lt: z.string().exactOptional(),
        positions__gte: z.string().exactOptional(),
        positions__gt: z.string().exactOptional(),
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
        cable_end__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        location_id__n: z.string().exactOptional(),
        location__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        rack__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_chassis_id__n: z.string().exactOptional(),
        virtual_chassis__n: z.string().exactOptional(),
        module_id__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(RearPortSchema),
      }),
    ),
  postDcimRearPorts: oc
    .route({ method: 'POST', path: '/dcim/rear-ports/', tags: ['dcim'], successStatus: 201 })
    .input(WritableRearPortSchema)
    .output(RearPortSchema),
  putDcimRearPorts: oc
    .route({ method: 'PUT', path: '/dcim/rear-ports/', tags: ['dcim'] })
    .input(WritableRearPortSchema)
    .output(RearPortSchema),
  deleteDcimRearPorts: oc.route({
    method: 'DELETE',
    path: '/dcim/rear-ports/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimRearPorts: oc
    .route({ method: 'PATCH', path: '/dcim/rear-ports/', tags: ['dcim'] })
    .input(WritableRearPortSchema)
    .output(RearPortSchema),
  getDcimRearPortsId: oc
    .route({ method: 'GET', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RearPortSchema),
  putDcimRearPortsId: oc
    .route({ method: 'PUT', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        module: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        positions: z.int().min(1).max(1024).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z.enum([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RearPortSchema),
  deleteDcimRearPortsId: oc
    .route({ method: 'DELETE', path: '/dcim/rear-ports/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimRearPortsId: oc
    .route({ method: 'PATCH', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        label: z.string().max(64).meta({ description: 'Physical label' }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link_peers: z
          .array(z.string().nullable())
          .meta({
            description: '\nReturn the appropriate serializer for the link termination model.\n',
            readOnly: true,
          })
          .exactOptional(),
        link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
        mark_connected: z
          .boolean()
          .meta({ description: 'Treat as if a cable is connected' })
          .exactOptional(),
        module: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(64),
        positions: z.int().min(1).max(1024).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        type: z.enum([
          '8p8c',
          '8p6c',
          '8p4c',
          '8p2c',
          '6p6c',
          '6p4c',
          '6p2c',
          '4p4c',
          '4p2c',
          'gg45',
          'tera-4p',
          'tera-2p',
          'tera-1p',
          '110-punch',
          'bnc',
          'f',
          'n',
          'mrj21',
          'fc',
          'lc',
          'lc-pc',
          'lc-upc',
          'lc-apc',
          'lsh',
          'lsh-pc',
          'lsh-upc',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-pc',
          'sc-upc',
          'sc-apc',
          'st',
          'cs',
          'sn',
          'sma-905',
          'sma-906',
          'urm-p2',
          'urm-p4',
          'urm-p8',
          'splice',
          'other',
        ]),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RearPortSchema),
  getDcimRearPortsIdPaths: oc
    .route({
      method: 'GET',
      path: '/dcim/rear-ports/{id}/paths/',
      tags: ['dcim'],
      description: 'Return all CablePaths which traverse a given pass-through port.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RearPortSchema),
  getDcimRegions: oc
    .route({ method: 'GET', path: '/dcim/regions/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(RegionSchema),
      }),
    ),
  postDcimRegions: oc
    .route({ method: 'POST', path: '/dcim/regions/', tags: ['dcim'], successStatus: 201 })
    .input(WritableRegionSchema)
    .output(RegionSchema),
  putDcimRegions: oc
    .route({ method: 'PUT', path: '/dcim/regions/', tags: ['dcim'] })
    .input(WritableRegionSchema)
    .output(RegionSchema),
  deleteDcimRegions: oc.route({
    method: 'DELETE',
    path: '/dcim/regions/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimRegions: oc
    .route({ method: 'PATCH', path: '/dcim/regions/', tags: ['dcim'] })
    .input(WritableRegionSchema)
    .output(RegionSchema),
  getDcimRegionsId: oc
    .route({ method: 'GET', path: '/dcim/regions/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RegionSchema),
  putDcimRegionsId: oc
    .route({ method: 'PUT', path: '/dcim/regions/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parent: z.int().nullable().exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RegionSchema),
  deleteDcimRegionsId: oc
    .route({ method: 'DELETE', path: '/dcim/regions/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimRegionsId: oc
    .route({ method: 'PATCH', path: '/dcim/regions/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parent: z.int().nullable().exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RegionSchema),
  getDcimSiteGroups: oc
    .route({ method: 'GET', path: '/dcim/site-groups/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(SiteGroupSchema),
      }),
    ),
  postDcimSiteGroups: oc
    .route({ method: 'POST', path: '/dcim/site-groups/', tags: ['dcim'], successStatus: 201 })
    .input(WritableSiteGroupSchema)
    .output(SiteGroupSchema),
  putDcimSiteGroups: oc
    .route({ method: 'PUT', path: '/dcim/site-groups/', tags: ['dcim'] })
    .input(WritableSiteGroupSchema)
    .output(SiteGroupSchema),
  deleteDcimSiteGroups: oc.route({
    method: 'DELETE',
    path: '/dcim/site-groups/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimSiteGroups: oc
    .route({ method: 'PATCH', path: '/dcim/site-groups/', tags: ['dcim'] })
    .input(WritableSiteGroupSchema)
    .output(SiteGroupSchema),
  getDcimSiteGroupsId: oc
    .route({ method: 'GET', path: '/dcim/site-groups/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(SiteGroupSchema),
  putDcimSiteGroupsId: oc
    .route({ method: 'PUT', path: '/dcim/site-groups/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parent: z.int().nullable().exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SiteGroupSchema),
  deleteDcimSiteGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/site-groups/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimSiteGroupsId: oc
    .route({ method: 'PATCH', path: '/dcim/site-groups/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parent: z.int().nullable().exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SiteGroupSchema),
  getDcimSites: oc
    .route({ method: 'GET', path: '/dcim/sites/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        facility: z.string().exactOptional(),
        latitude: z.string().exactOptional(),
        longitude: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        status: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        asn: z.string().exactOptional(),
        asn_id: z.string().exactOptional(),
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
        facility__n: z.string().exactOptional(),
        facility__ic: z.string().exactOptional(),
        facility__nic: z.string().exactOptional(),
        facility__iew: z.string().exactOptional(),
        facility__niew: z.string().exactOptional(),
        facility__isw: z.string().exactOptional(),
        facility__nisw: z.string().exactOptional(),
        facility__ie: z.string().exactOptional(),
        facility__nie: z.string().exactOptional(),
        facility__empty: z.string().exactOptional(),
        latitude__n: z.string().exactOptional(),
        latitude__lte: z.string().exactOptional(),
        latitude__lt: z.string().exactOptional(),
        latitude__gte: z.string().exactOptional(),
        latitude__gt: z.string().exactOptional(),
        longitude__n: z.string().exactOptional(),
        longitude__lte: z.string().exactOptional(),
        longitude__lt: z.string().exactOptional(),
        longitude__gte: z.string().exactOptional(),
        longitude__gt: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        asn__n: z.string().exactOptional(),
        asn_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(SiteSchema),
      }),
    ),
  postDcimSites: oc
    .route({ method: 'POST', path: '/dcim/sites/', tags: ['dcim'], successStatus: 201 })
    .input(WritableSiteSchema)
    .output(SiteSchema),
  putDcimSites: oc
    .route({ method: 'PUT', path: '/dcim/sites/', tags: ['dcim'] })
    .input(WritableSiteSchema)
    .output(SiteSchema),
  deleteDcimSites: oc.route({
    method: 'DELETE',
    path: '/dcim/sites/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimSites: oc
    .route({ method: 'PATCH', path: '/dcim/sites/', tags: ['dcim'] })
    .input(WritableSiteSchema)
    .output(SiteSchema),
  getDcimSitesId: oc
    .route({ method: 'GET', path: '/dcim/sites/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(SiteSchema),
  putDcimSitesId: oc
    .route({ method: 'PUT', path: '/dcim/sites/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        asns: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        facility: z
          .string()
          .max(50)
          .meta({ description: 'Local facility ID or description' })
          .exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        latitude: z
          .number()
          .nullable()
          .meta({ description: 'GPS coordinate (latitude)' })
          .exactOptional(),
        longitude: z
          .number()
          .nullable()
          .meta({ description: 'GPS coordinate (longitude)' })
          .exactOptional(),
        name: z.string().min(1).max(100),
        physical_address: z.string().max(200).exactOptional(),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        region: z.int().nullable().exactOptional(),
        shipping_address: z.string().max(200).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        status: z
          .enum(['planned', 'staging', 'active', 'decommissioning', 'retired'])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        time_zone: z.string().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SiteSchema),
  deleteDcimSitesId: oc
    .route({ method: 'DELETE', path: '/dcim/sites/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimSitesId: oc
    .route({ method: 'PATCH', path: '/dcim/sites/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        asns: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        facility: z
          .string()
          .max(50)
          .meta({ description: 'Local facility ID or description' })
          .exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        latitude: z
          .number()
          .nullable()
          .meta({ description: 'GPS coordinate (latitude)' })
          .exactOptional(),
        longitude: z
          .number()
          .nullable()
          .meta({ description: 'GPS coordinate (longitude)' })
          .exactOptional(),
        name: z.string().min(1).max(100),
        physical_address: z.string().max(200).exactOptional(),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        region: z.int().nullable().exactOptional(),
        shipping_address: z.string().max(200).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        status: z
          .enum(['planned', 'staging', 'active', 'decommissioning', 'retired'])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        time_zone: z.string().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(SiteSchema),
  getDcimVirtualChassis: oc
    .route({ method: 'GET', path: '/dcim/virtual-chassis/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        master_id: z.string().exactOptional(),
        master: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        domain__n: z.string().exactOptional(),
        domain__ic: z.string().exactOptional(),
        domain__nic: z.string().exactOptional(),
        domain__iew: z.string().exactOptional(),
        domain__niew: z.string().exactOptional(),
        domain__isw: z.string().exactOptional(),
        domain__nisw: z.string().exactOptional(),
        domain__ie: z.string().exactOptional(),
        domain__nie: z.string().exactOptional(),
        domain__empty: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        master_id__n: z.string().exactOptional(),
        master__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(VirtualChassisSchema),
      }),
    ),
  postDcimVirtualChassis: oc
    .route({ method: 'POST', path: '/dcim/virtual-chassis/', tags: ['dcim'], successStatus: 201 })
    .input(WritableVirtualChassisSchema)
    .output(VirtualChassisSchema),
  putDcimVirtualChassis: oc
    .route({ method: 'PUT', path: '/dcim/virtual-chassis/', tags: ['dcim'] })
    .input(WritableVirtualChassisSchema)
    .output(VirtualChassisSchema),
  deleteDcimVirtualChassis: oc.route({
    method: 'DELETE',
    path: '/dcim/virtual-chassis/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimVirtualChassis: oc
    .route({ method: 'PATCH', path: '/dcim/virtual-chassis/', tags: ['dcim'] })
    .input(WritableVirtualChassisSchema)
    .output(VirtualChassisSchema),
  getDcimVirtualChassisId: oc
    .route({ method: 'GET', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(VirtualChassisSchema),
  putDcimVirtualChassisId: oc
    .route({ method: 'PUT', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        domain: z.string().max(30).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        master: z.int().nullable().exactOptional(),
        member_count: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(64),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VirtualChassisSchema),
  deleteDcimVirtualChassisId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/virtual-chassis/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimVirtualChassisId: oc
    .route({ method: 'PATCH', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        domain: z.string().max(30).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        master: z.int().nullable().exactOptional(),
        member_count: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(64),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VirtualChassisSchema),
  getDcimVirtualDeviceContexts: oc
    .route({ method: 'GET', path: '/dcim/virtual-device-contexts/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        status: z.string().exactOptional(),
        has_primary_ip: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(VirtualDeviceContextSchema),
      }),
    ),
  postDcimVirtualDeviceContexts: oc
    .route({
      method: 'POST',
      path: '/dcim/virtual-device-contexts/',
      tags: ['dcim'],
      successStatus: 201,
    })
    .input(WritableVirtualDeviceContextSchema)
    .output(VirtualDeviceContextSchema),
  putDcimVirtualDeviceContexts: oc
    .route({ method: 'PUT', path: '/dcim/virtual-device-contexts/', tags: ['dcim'] })
    .input(WritableVirtualDeviceContextSchema)
    .output(VirtualDeviceContextSchema),
  deleteDcimVirtualDeviceContexts: oc.route({
    method: 'DELETE',
    path: '/dcim/virtual-device-contexts/',
    tags: ['dcim'],
    successStatus: 204,
  }),
  patchDcimVirtualDeviceContexts: oc
    .route({ method: 'PATCH', path: '/dcim/virtual-device-contexts/', tags: ['dcim'] })
    .input(WritableVirtualDeviceContextSchema)
    .output(VirtualDeviceContextSchema),
  getDcimVirtualDeviceContextsId: oc
    .route({ method: 'GET', path: '/dcim/virtual-device-contexts/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(VirtualDeviceContextSchema),
  putDcimVirtualDeviceContextsId: oc
    .route({ method: 'PUT', path: '/dcim/virtual-device-contexts/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        identifier: z
          .int()
          .min(0)
          .max(32767)
          .nullable()
          .meta({ description: 'Numeric identifier unique to the parent device' })
          .exactOptional(),
        interface_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(64),
        primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
        primary_ip4: z.int().nullable().exactOptional(),
        primary_ip6: z.int().nullable().exactOptional(),
        status: z.enum(['active', 'planned', 'offline']),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VirtualDeviceContextSchema),
  deleteDcimVirtualDeviceContextsId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/virtual-device-contexts/{id}/',
      tags: ['dcim'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimVirtualDeviceContextsId: oc
    .route({ method: 'PATCH', path: '/dcim/virtual-device-contexts/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        identifier: z
          .int()
          .min(0)
          .max(32767)
          .nullable()
          .meta({ description: 'Numeric identifier unique to the parent device' })
          .exactOptional(),
        interface_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(64),
        primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
        primary_ip4: z.int().nullable().exactOptional(),
        primary_ip6: z.int().nullable().exactOptional(),
        status: z.enum(['active', 'planned', 'offline']),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VirtualDeviceContextSchema),
  getExtrasConfigContexts: oc
    .route({ method: 'GET', path: '/extras/config-contexts/', tags: ['extras'] })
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  postExtrasConfigContexts: oc
    .route({
      method: 'POST',
      path: '/extras/config-contexts/',
      tags: ['extras'],
      successStatus: 201,
    })
    .input(WritableConfigContextSchema)
    .output(ConfigContextSchema),
  putExtrasConfigContexts: oc
    .route({ method: 'PUT', path: '/extras/config-contexts/', tags: ['extras'] })
    .input(WritableConfigContextSchema)
    .output(ConfigContextSchema),
  deleteExtrasConfigContexts: oc.route({
    method: 'DELETE',
    path: '/extras/config-contexts/',
    tags: ['extras'],
    successStatus: 204,
  }),
  patchExtrasConfigContexts: oc
    .route({ method: 'PATCH', path: '/extras/config-contexts/', tags: ['extras'] })
    .input(WritableConfigContextSchema)
    .output(ConfigContextSchema),
  getExtrasConfigContextsId: oc
    .route({ method: 'GET', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ConfigContextSchema),
  putExtrasConfigContextsId: oc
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
    .output(ConfigContextSchema),
  deleteExtrasConfigContextsId: oc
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
    ),
  patchExtrasConfigContextsId: oc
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
    .output(ConfigContextSchema),
  getExtrasContentTypes: oc
    .route({
      method: 'GET',
      path: '/extras/content-types/',
      tags: ['extras'],
      description:
        'Read-only list of ContentTypes. Limit results to ContentTypes pertinent to NetBox objects.',
    })
    .input(
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        app_label: z.string().exactOptional(),
        model: z.string().exactOptional(),
        q: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ContentTypeSchema),
      }),
    ),
  getExtrasContentTypesId: oc
    .route({
      method: 'GET',
      path: '/extras/content-types/{id}/',
      tags: ['extras'],
      description:
        'Read-only list of ContentTypes. Limit results to ContentTypes pertinent to NetBox objects.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ContentTypeSchema),
  getExtrasCustomFields: oc
    .route({ method: 'GET', path: '/extras/custom-fields/', tags: ['extras'] })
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(CustomFieldSchema),
      }),
    ),
  postExtrasCustomFields: oc
    .route({ method: 'POST', path: '/extras/custom-fields/', tags: ['extras'], successStatus: 201 })
    .input(WritableCustomFieldSchema)
    .output(CustomFieldSchema),
  putExtrasCustomFields: oc
    .route({ method: 'PUT', path: '/extras/custom-fields/', tags: ['extras'] })
    .input(WritableCustomFieldSchema)
    .output(CustomFieldSchema),
  deleteExtrasCustomFields: oc.route({
    method: 'DELETE',
    path: '/extras/custom-fields/',
    tags: ['extras'],
    successStatus: 204,
  }),
  patchExtrasCustomFields: oc
    .route({ method: 'PATCH', path: '/extras/custom-fields/', tags: ['extras'] })
    .input(WritableCustomFieldSchema)
    .output(CustomFieldSchema),
  getExtrasCustomFieldsId: oc
    .route({ method: 'GET', path: '/extras/custom-fields/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(CustomFieldSchema),
  putExtrasCustomFieldsId: oc
    .route({ method: 'PUT', path: '/extras/custom-fields/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(CustomFieldSchema),
  deleteExtrasCustomFieldsId: oc
    .route({
      method: 'DELETE',
      path: '/extras/custom-fields/{id}/',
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
    ),
  patchExtrasCustomFieldsId: oc
    .route({ method: 'PATCH', path: '/extras/custom-fields/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(CustomFieldSchema),
  getExtrasCustomLinks: oc
    .route({ method: 'GET', path: '/extras/custom-links/', tags: ['extras'] })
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(CustomLinkSchema),
      }),
    ),
  postExtrasCustomLinks: oc
    .route({ method: 'POST', path: '/extras/custom-links/', tags: ['extras'], successStatus: 201 })
    .input(CustomLinkSchema)
    .output(CustomLinkSchema),
  putExtrasCustomLinks: oc
    .route({ method: 'PUT', path: '/extras/custom-links/', tags: ['extras'] })
    .input(CustomLinkSchema)
    .output(CustomLinkSchema),
  deleteExtrasCustomLinks: oc.route({
    method: 'DELETE',
    path: '/extras/custom-links/',
    tags: ['extras'],
    successStatus: 204,
  }),
  patchExtrasCustomLinks: oc
    .route({ method: 'PATCH', path: '/extras/custom-links/', tags: ['extras'] })
    .input(CustomLinkSchema)
    .output(CustomLinkSchema),
  getExtrasCustomLinksId: oc
    .route({ method: 'GET', path: '/extras/custom-links/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(CustomLinkSchema),
  putExtrasCustomLinksId: oc
    .route({ method: 'PUT', path: '/extras/custom-links/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(CustomLinkSchema),
  deleteExtrasCustomLinksId: oc
    .route({
      method: 'DELETE',
      path: '/extras/custom-links/{id}/',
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
    ),
  patchExtrasCustomLinksId: oc
    .route({ method: 'PATCH', path: '/extras/custom-links/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(CustomLinkSchema),
  getExtrasExportTemplates: oc
    .route({ method: 'GET', path: '/extras/export-templates/', tags: ['extras'] })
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  postExtrasExportTemplates: oc
    .route({
      method: 'POST',
      path: '/extras/export-templates/',
      tags: ['extras'],
      successStatus: 201,
    })
    .input(ExportTemplateSchema)
    .output(ExportTemplateSchema),
  putExtrasExportTemplates: oc
    .route({ method: 'PUT', path: '/extras/export-templates/', tags: ['extras'] })
    .input(ExportTemplateSchema)
    .output(ExportTemplateSchema),
  deleteExtrasExportTemplates: oc.route({
    method: 'DELETE',
    path: '/extras/export-templates/',
    tags: ['extras'],
    successStatus: 204,
  }),
  patchExtrasExportTemplates: oc
    .route({ method: 'PATCH', path: '/extras/export-templates/', tags: ['extras'] })
    .input(ExportTemplateSchema)
    .output(ExportTemplateSchema),
  getExtrasExportTemplatesId: oc
    .route({ method: 'GET', path: '/extras/export-templates/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ExportTemplateSchema),
  putExtrasExportTemplatesId: oc
    .route({ method: 'PUT', path: '/extras/export-templates/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(ExportTemplateSchema),
  deleteExtrasExportTemplatesId: oc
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
    ),
  patchExtrasExportTemplatesId: oc
    .route({ method: 'PATCH', path: '/extras/export-templates/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(ExportTemplateSchema),
  getExtrasImageAttachments: oc
    .route({ method: 'GET', path: '/extras/image-attachments/', tags: ['extras'] })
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  postExtrasImageAttachments: oc
    .route({
      method: 'POST',
      path: '/extras/image-attachments/',
      tags: ['extras'],
      successStatus: 201,
    })
    .input(ImageAttachmentSchema)
    .output(ImageAttachmentSchema),
  putExtrasImageAttachments: oc
    .route({ method: 'PUT', path: '/extras/image-attachments/', tags: ['extras'] })
    .input(ImageAttachmentSchema)
    .output(ImageAttachmentSchema),
  deleteExtrasImageAttachments: oc.route({
    method: 'DELETE',
    path: '/extras/image-attachments/',
    tags: ['extras'],
    successStatus: 204,
  }),
  patchExtrasImageAttachments: oc
    .route({ method: 'PATCH', path: '/extras/image-attachments/', tags: ['extras'] })
    .input(ImageAttachmentSchema)
    .output(ImageAttachmentSchema),
  getExtrasImageAttachmentsId: oc
    .route({ method: 'GET', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ImageAttachmentSchema),
  putExtrasImageAttachmentsId: oc
    .route({ method: 'PUT', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(ImageAttachmentSchema),
  deleteExtrasImageAttachmentsId: oc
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
    ),
  patchExtrasImageAttachmentsId: oc
    .route({ method: 'PATCH', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(ImageAttachmentSchema),
  getExtrasJobResults: oc
    .route({
      method: 'GET',
      path: '/extras/job-results/',
      tags: ['extras'],
      description: 'Retrieve a list of job results',
    })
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(JobResultSchema),
      }),
    ),
  getExtrasJobResultsId: oc
    .route({
      method: 'GET',
      path: '/extras/job-results/{id}/',
      tags: ['extras'],
      description: 'Retrieve a list of job results',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(JobResultSchema),
  getExtrasJournalEntries: oc
    .route({ method: 'GET', path: '/extras/journal-entries/', tags: ['extras'] })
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(JournalEntrySchema),
      }),
    ),
  postExtrasJournalEntries: oc
    .route({
      method: 'POST',
      path: '/extras/journal-entries/',
      tags: ['extras'],
      successStatus: 201,
    })
    .input(WritableJournalEntrySchema)
    .output(JournalEntrySchema),
  putExtrasJournalEntries: oc
    .route({ method: 'PUT', path: '/extras/journal-entries/', tags: ['extras'] })
    .input(WritableJournalEntrySchema)
    .output(JournalEntrySchema),
  deleteExtrasJournalEntries: oc.route({
    method: 'DELETE',
    path: '/extras/journal-entries/',
    tags: ['extras'],
    successStatus: 204,
  }),
  patchExtrasJournalEntries: oc
    .route({ method: 'PATCH', path: '/extras/journal-entries/', tags: ['extras'] })
    .input(WritableJournalEntrySchema)
    .output(JournalEntrySchema),
  getExtrasJournalEntriesId: oc
    .route({ method: 'GET', path: '/extras/journal-entries/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(JournalEntrySchema),
  putExtrasJournalEntriesId: oc
    .route({ method: 'PUT', path: '/extras/journal-entries/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(JournalEntrySchema),
  deleteExtrasJournalEntriesId: oc
    .route({
      method: 'DELETE',
      path: '/extras/journal-entries/{id}/',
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
    ),
  patchExtrasJournalEntriesId: oc
    .route({ method: 'PATCH', path: '/extras/journal-entries/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(JournalEntrySchema),
  getExtrasObjectChanges: oc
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getExtrasObjectChangesId: oc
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
    .output(ObjectChangeSchema),
  getExtrasReports: oc.route({
    method: 'GET',
    path: '/extras/reports/',
    tags: ['extras'],
    description:
      'Compile all reports and their related results (if any). Result data is deferred in the list view.',
  }),
  getExtrasReportsId: oc
    .route({
      method: 'GET',
      path: '/extras/reports/{id}/',
      tags: ['extras'],
      description: 'Retrieve a single Report identified as "<module>.<report>".',
    })
    .input(z.object({ id: z.string() })),
  postExtrasReportsIdRun: oc
    .route({
      method: 'POST',
      path: '/extras/reports/{id}/run/',
      tags: ['extras'],
      description:
        'Run a Report identified as "<module>.<script>" and return the pending JobResult as the result',
      successStatus: 201,
    })
    .input(z.object({ id: z.string() })),
  getExtrasSavedFilters: oc
    .route({ method: 'GET', path: '/extras/saved-filters/', tags: ['extras'] })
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(SavedFilterSchema),
      }),
    ),
  postExtrasSavedFilters: oc
    .route({ method: 'POST', path: '/extras/saved-filters/', tags: ['extras'], successStatus: 201 })
    .input(SavedFilterSchema)
    .output(SavedFilterSchema),
  putExtrasSavedFilters: oc
    .route({ method: 'PUT', path: '/extras/saved-filters/', tags: ['extras'] })
    .input(SavedFilterSchema)
    .output(SavedFilterSchema),
  deleteExtrasSavedFilters: oc.route({
    method: 'DELETE',
    path: '/extras/saved-filters/',
    tags: ['extras'],
    successStatus: 204,
  }),
  patchExtrasSavedFilters: oc
    .route({ method: 'PATCH', path: '/extras/saved-filters/', tags: ['extras'] })
    .input(SavedFilterSchema)
    .output(SavedFilterSchema),
  getExtrasSavedFiltersId: oc
    .route({ method: 'GET', path: '/extras/saved-filters/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(SavedFilterSchema),
  putExtrasSavedFiltersId: oc
    .route({ method: 'PUT', path: '/extras/saved-filters/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(SavedFilterSchema),
  deleteExtrasSavedFiltersId: oc
    .route({
      method: 'DELETE',
      path: '/extras/saved-filters/{id}/',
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
    ),
  patchExtrasSavedFiltersId: oc
    .route({ method: 'PATCH', path: '/extras/saved-filters/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(SavedFilterSchema),
  getExtrasScripts: oc.route({ method: 'GET', path: '/extras/scripts/', tags: ['extras'] }),
  getExtrasScriptsId: oc
    .route({ method: 'GET', path: '/extras/scripts/{id}/', tags: ['extras'] })
    .input(z.object({ id: z.string() })),
  getExtrasTags: oc
    .route({ method: 'GET', path: '/extras/tags/', tags: ['extras'] })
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  postExtrasTags: oc
    .route({ method: 'POST', path: '/extras/tags/', tags: ['extras'], successStatus: 201 })
    .input(TagSchema)
    .output(TagSchema),
  putExtrasTags: oc
    .route({ method: 'PUT', path: '/extras/tags/', tags: ['extras'] })
    .input(TagSchema)
    .output(TagSchema),
  deleteExtrasTags: oc.route({
    method: 'DELETE',
    path: '/extras/tags/',
    tags: ['extras'],
    successStatus: 204,
  }),
  patchExtrasTags: oc
    .route({ method: 'PATCH', path: '/extras/tags/', tags: ['extras'] })
    .input(TagSchema)
    .output(TagSchema),
  getExtrasTagsId: oc
    .route({ method: 'GET', path: '/extras/tags/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(TagSchema),
  putExtrasTagsId: oc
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
    .output(TagSchema),
  deleteExtrasTagsId: oc
    .route({ method: 'DELETE', path: '/extras/tags/{id}/', tags: ['extras'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchExtrasTagsId: oc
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
    .output(TagSchema),
  getExtrasWebhooks: oc
    .route({ method: 'GET', path: '/extras/webhooks/', tags: ['extras'] })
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(WebhookSchema),
      }),
    ),
  postExtrasWebhooks: oc
    .route({ method: 'POST', path: '/extras/webhooks/', tags: ['extras'], successStatus: 201 })
    .input(WebhookSchema)
    .output(WebhookSchema),
  putExtrasWebhooks: oc
    .route({ method: 'PUT', path: '/extras/webhooks/', tags: ['extras'] })
    .input(WebhookSchema)
    .output(WebhookSchema),
  deleteExtrasWebhooks: oc.route({
    method: 'DELETE',
    path: '/extras/webhooks/',
    tags: ['extras'],
    successStatus: 204,
  }),
  patchExtrasWebhooks: oc
    .route({ method: 'PATCH', path: '/extras/webhooks/', tags: ['extras'] })
    .input(WebhookSchema)
    .output(WebhookSchema),
  getExtrasWebhooksId: oc
    .route({ method: 'GET', path: '/extras/webhooks/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(WebhookSchema),
  putExtrasWebhooksId: oc
    .route({ method: 'PUT', path: '/extras/webhooks/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(WebhookSchema),
  deleteExtrasWebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/extras/webhooks/{id}/',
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
    ),
  patchExtrasWebhooksId: oc
    .route({ method: 'PATCH', path: '/extras/webhooks/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(WebhookSchema),
  getIpamAggregates: oc
    .route({ method: 'GET', path: '/ipam/aggregates/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        date_added: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        family: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        prefix: z.string().exactOptional(),
        rir_id: z.string().exactOptional(),
        rir: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        rir_id__n: z.string().exactOptional(),
        rir__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(AggregateSchema),
      }),
    ),
  postIpamAggregates: oc
    .route({ method: 'POST', path: '/ipam/aggregates/', tags: ['ipam'], successStatus: 201 })
    .input(WritableAggregateSchema)
    .output(AggregateSchema),
  putIpamAggregates: oc
    .route({ method: 'PUT', path: '/ipam/aggregates/', tags: ['ipam'] })
    .input(WritableAggregateSchema)
    .output(AggregateSchema),
  deleteIpamAggregates: oc.route({
    method: 'DELETE',
    path: '/ipam/aggregates/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamAggregates: oc
    .route({ method: 'PATCH', path: '/ipam/aggregates/', tags: ['ipam'] })
    .input(WritableAggregateSchema)
    .output(AggregateSchema),
  getIpamAggregatesId: oc
    .route({ method: 'GET', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(AggregateSchema),
  putIpamAggregatesId: oc
    .route({ method: 'PUT', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        date_added: z.iso.date().nullable().exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        prefix: z.string(),
        rir: z.int(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(AggregateSchema),
  deleteIpamAggregatesId: oc
    .route({ method: 'DELETE', path: '/ipam/aggregates/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamAggregatesId: oc
    .route({ method: 'PATCH', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        date_added: z.iso.date().nullable().exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        prefix: z.string(),
        rir: z.int(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(AggregateSchema),
  getIpamAsns: oc
    .route({ method: 'GET', path: '/ipam/asns/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        asn: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        rir_id: z.string().exactOptional(),
        rir: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        asn__n: z.string().exactOptional(),
        asn__lte: z.string().exactOptional(),
        asn__lt: z.string().exactOptional(),
        asn__gte: z.string().exactOptional(),
        asn__gt: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        rir_id__n: z.string().exactOptional(),
        rir__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ASNSchema),
      }),
    ),
  postIpamAsns: oc
    .route({ method: 'POST', path: '/ipam/asns/', tags: ['ipam'], successStatus: 201 })
    .input(WritableASNSchema)
    .output(ASNSchema),
  putIpamAsns: oc
    .route({ method: 'PUT', path: '/ipam/asns/', tags: ['ipam'] })
    .input(WritableASNSchema)
    .output(ASNSchema),
  deleteIpamAsns: oc.route({
    method: 'DELETE',
    path: '/ipam/asns/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamAsns: oc
    .route({ method: 'PATCH', path: '/ipam/asns/', tags: ['ipam'] })
    .input(WritableASNSchema)
    .output(ASNSchema),
  getIpamAsnsId: oc
    .route({ method: 'GET', path: '/ipam/asns/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ASNSchema),
  putIpamAsnsId: oc
    .route({ method: 'PUT', path: '/ipam/asns/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        asn: z
          .int()
          .min(1)
          .max(4294967295)
          .meta({ description: '32-bit autonomous system number' }),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        provider_count: z.int().meta({ readOnly: true }).exactOptional(),
        rir: z.int(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ASNSchema),
  deleteIpamAsnsId: oc
    .route({ method: 'DELETE', path: '/ipam/asns/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamAsnsId: oc
    .route({ method: 'PATCH', path: '/ipam/asns/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        asn: z
          .int()
          .min(1)
          .max(4294967295)
          .meta({ description: '32-bit autonomous system number' }),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        provider_count: z.int().meta({ readOnly: true }).exactOptional(),
        rir: z.int(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ASNSchema),
  getIpamFhrpGroupAssignments: oc
    .route({ method: 'GET', path: '/ipam/fhrp-group-assignments/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        interface_type: z.string().exactOptional(),
        interface_id: z.string().exactOptional(),
        priority: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        device: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        interface_type__n: z.string().exactOptional(),
        interface_id__n: z.string().exactOptional(),
        interface_id__lte: z.string().exactOptional(),
        interface_id__lt: z.string().exactOptional(),
        interface_id__gte: z.string().exactOptional(),
        interface_id__gt: z.string().exactOptional(),
        priority__n: z.string().exactOptional(),
        priority__lte: z.string().exactOptional(),
        priority__lt: z.string().exactOptional(),
        priority__gte: z.string().exactOptional(),
        priority__gt: z.string().exactOptional(),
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(FHRPGroupAssignmentSchema),
      }),
    ),
  postIpamFhrpGroupAssignments: oc
    .route({
      method: 'POST',
      path: '/ipam/fhrp-group-assignments/',
      tags: ['ipam'],
      successStatus: 201,
    })
    .input(WritableFHRPGroupAssignmentSchema)
    .output(FHRPGroupAssignmentSchema),
  putIpamFhrpGroupAssignments: oc
    .route({ method: 'PUT', path: '/ipam/fhrp-group-assignments/', tags: ['ipam'] })
    .input(WritableFHRPGroupAssignmentSchema)
    .output(FHRPGroupAssignmentSchema),
  deleteIpamFhrpGroupAssignments: oc.route({
    method: 'DELETE',
    path: '/ipam/fhrp-group-assignments/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamFhrpGroupAssignments: oc
    .route({ method: 'PATCH', path: '/ipam/fhrp-group-assignments/', tags: ['ipam'] })
    .input(WritableFHRPGroupAssignmentSchema)
    .output(FHRPGroupAssignmentSchema),
  getIpamFhrpGroupAssignmentsId: oc
    .route({ method: 'GET', path: '/ipam/fhrp-group-assignments/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(FHRPGroupAssignmentSchema),
  putIpamFhrpGroupAssignmentsId: oc
    .route({ method: 'PUT', path: '/ipam/fhrp-group-assignments/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int(),
        interface: z.object({}).meta({ readOnly: true }).exactOptional(),
        interface_id: z.int().min(0).max(9223372036854776000),
        interface_type: z.string(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        priority: z.int().min(0).max(255),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(FHRPGroupAssignmentSchema),
  deleteIpamFhrpGroupAssignmentsId: oc
    .route({
      method: 'DELETE',
      path: '/ipam/fhrp-group-assignments/{id}/',
      tags: ['ipam'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamFhrpGroupAssignmentsId: oc
    .route({ method: 'PATCH', path: '/ipam/fhrp-group-assignments/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int(),
        interface: z.object({}).meta({ readOnly: true }).exactOptional(),
        interface_id: z.int().min(0).max(9223372036854776000),
        interface_type: z.string(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        priority: z.int().min(0).max(255),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(FHRPGroupAssignmentSchema),
  getIpamFhrpGroups: oc
    .route({ method: 'GET', path: '/ipam/fhrp-groups/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        auth_key: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        auth_type: z.string().exactOptional(),
        related_ip: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group_id__lte: z.string().exactOptional(),
        group_id__lt: z.string().exactOptional(),
        group_id__gte: z.string().exactOptional(),
        group_id__gt: z.string().exactOptional(),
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
        auth_key__n: z.string().exactOptional(),
        auth_key__ic: z.string().exactOptional(),
        auth_key__nic: z.string().exactOptional(),
        auth_key__iew: z.string().exactOptional(),
        auth_key__niew: z.string().exactOptional(),
        auth_key__isw: z.string().exactOptional(),
        auth_key__nisw: z.string().exactOptional(),
        auth_key__ie: z.string().exactOptional(),
        auth_key__nie: z.string().exactOptional(),
        auth_key__empty: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        protocol__n: z.string().exactOptional(),
        auth_type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(FHRPGroupSchema),
      }),
    ),
  postIpamFhrpGroups: oc
    .route({ method: 'POST', path: '/ipam/fhrp-groups/', tags: ['ipam'], successStatus: 201 })
    .input(FHRPGroupSchema)
    .output(FHRPGroupSchema),
  putIpamFhrpGroups: oc
    .route({ method: 'PUT', path: '/ipam/fhrp-groups/', tags: ['ipam'] })
    .input(FHRPGroupSchema)
    .output(FHRPGroupSchema),
  deleteIpamFhrpGroups: oc.route({
    method: 'DELETE',
    path: '/ipam/fhrp-groups/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamFhrpGroups: oc
    .route({ method: 'PATCH', path: '/ipam/fhrp-groups/', tags: ['ipam'] })
    .input(FHRPGroupSchema)
    .output(FHRPGroupSchema),
  getIpamFhrpGroupsId: oc
    .route({ method: 'GET', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(FHRPGroupSchema),
  putIpamFhrpGroupsId: oc
    .route({ method: 'PUT', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        auth_key: z.string().max(255).exactOptional(),
        auth_type: z.enum(['plaintext', 'md5']).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group_id: z.int().min(0).max(32767),
        ip_addresses: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().max(100).exactOptional(),
        protocol: z.enum(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(FHRPGroupSchema),
  deleteIpamFhrpGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/ipam/fhrp-groups/{id}/',
      tags: ['ipam'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamFhrpGroupsId: oc
    .route({ method: 'PATCH', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        auth_key: z.string().max(255).exactOptional(),
        auth_type: z.enum(['plaintext', 'md5']).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group_id: z.int().min(0).max(32767),
        ip_addresses: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().max(100).exactOptional(),
        protocol: z.enum(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(FHRPGroupSchema),
  getIpamIpAddresses: oc
    .route({ method: 'GET', path: '/ipam/ip-addresses/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        dns_name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        family: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        parent: z.string().exactOptional(),
        address: z.string().exactOptional(),
        mask_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vrf_id: z.string().exactOptional(),
        vrf: z.string().exactOptional(),
        present_in_vrf_id: z.string().exactOptional(),
        present_in_vrf: z.string().exactOptional(),
        device: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        interface: z.string().exactOptional(),
        interface_id: z.string().exactOptional(),
        vminterface: z.string().exactOptional(),
        vminterface_id: z.string().exactOptional(),
        fhrpgroup_id: z.string().exactOptional(),
        assigned_to_interface: z.string().exactOptional(),
        status: z.string().exactOptional(),
        role: z.string().exactOptional(),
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
        dns_name__empty: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        vrf_id__n: z.string().exactOptional(),
        vrf__n: z.string().exactOptional(),
        interface__n: z.string().exactOptional(),
        interface_id__n: z.string().exactOptional(),
        vminterface__n: z.string().exactOptional(),
        vminterface_id__n: z.string().exactOptional(),
        fhrpgroup_id__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(IPAddressSchema),
      }),
    ),
  postIpamIpAddresses: oc
    .route({ method: 'POST', path: '/ipam/ip-addresses/', tags: ['ipam'], successStatus: 201 })
    .input(WritableIPAddressSchema)
    .output(IPAddressSchema),
  putIpamIpAddresses: oc
    .route({ method: 'PUT', path: '/ipam/ip-addresses/', tags: ['ipam'] })
    .input(WritableIPAddressSchema)
    .output(IPAddressSchema),
  deleteIpamIpAddresses: oc.route({
    method: 'DELETE',
    path: '/ipam/ip-addresses/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamIpAddresses: oc
    .route({ method: 'PATCH', path: '/ipam/ip-addresses/', tags: ['ipam'] })
    .input(WritableIPAddressSchema)
    .output(IPAddressSchema),
  getIpamIpAddressesId: oc
    .route({ method: 'GET', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(IPAddressSchema),
  putIpamIpAddressesId: oc
    .route({ method: 'PUT', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
        assigned_object_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
        assigned_object_type: z.string().nullable().exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        dns_name: z
          .string()
          .regex(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
          .max(255)
          .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
          .exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        nat_inside: z
          .int()
          .nullable()
          .meta({ description: 'The IP for which this address is the "outside" IP' })
          .exactOptional(),
        nat_outside: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
        role: z
          .enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'])
          .meta({ description: 'The functional role of this IP' })
          .exactOptional(),
        status: z
          .enum(['active', 'reserved', 'deprecated', 'dhcp', 'slaac'])
          .meta({ description: 'The operational status of this IP' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(IPAddressSchema),
  deleteIpamIpAddressesId: oc
    .route({
      method: 'DELETE',
      path: '/ipam/ip-addresses/{id}/',
      tags: ['ipam'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamIpAddressesId: oc
    .route({ method: 'PATCH', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
        assigned_object_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
        assigned_object_type: z.string().nullable().exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        dns_name: z
          .string()
          .regex(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
          .max(255)
          .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
          .exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        nat_inside: z
          .int()
          .nullable()
          .meta({ description: 'The IP for which this address is the "outside" IP' })
          .exactOptional(),
        nat_outside: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
        role: z
          .enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'])
          .meta({ description: 'The functional role of this IP' })
          .exactOptional(),
        status: z
          .enum(['active', 'reserved', 'deprecated', 'dhcp', 'slaac'])
          .meta({ description: 'The operational status of this IP' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(IPAddressSchema),
  getIpamIpRanges: oc
    .route({ method: 'GET', path: '/ipam/ip-ranges/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        description: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        family: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        start_address: z.string().exactOptional(),
        end_address: z.string().exactOptional(),
        contains: z.string().exactOptional(),
        vrf_id: z.string().exactOptional(),
        vrf: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        status: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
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
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        vrf_id__n: z.string().exactOptional(),
        vrf__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(IPRangeSchema),
      }),
    ),
  postIpamIpRanges: oc
    .route({ method: 'POST', path: '/ipam/ip-ranges/', tags: ['ipam'], successStatus: 201 })
    .input(WritableIPRangeSchema)
    .output(IPRangeSchema),
  putIpamIpRanges: oc
    .route({ method: 'PUT', path: '/ipam/ip-ranges/', tags: ['ipam'] })
    .input(WritableIPRangeSchema)
    .output(IPRangeSchema),
  deleteIpamIpRanges: oc.route({
    method: 'DELETE',
    path: '/ipam/ip-ranges/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamIpRanges: oc
    .route({ method: 'PATCH', path: '/ipam/ip-ranges/', tags: ['ipam'] })
    .input(WritableIPRangeSchema)
    .output(IPRangeSchema),
  getIpamIpRangesId: oc
    .route({ method: 'GET', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(IPRangeSchema),
  putIpamIpRangesId: oc
    .route({ method: 'PUT', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        children: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        end_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        role: z
          .int()
          .nullable()
          .meta({ description: 'The primary function of this range' })
          .exactOptional(),
        size: z.int().meta({ readOnly: true }).exactOptional(),
        start_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        status: z
          .enum(['active', 'reserved', 'deprecated'])
          .meta({ description: 'Operational status of this range' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(IPRangeSchema),
  deleteIpamIpRangesId: oc
    .route({ method: 'DELETE', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamIpRangesId: oc
    .route({ method: 'PATCH', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        children: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        end_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        role: z
          .int()
          .nullable()
          .meta({ description: 'The primary function of this range' })
          .exactOptional(),
        size: z.int().meta({ readOnly: true }).exactOptional(),
        start_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        status: z
          .enum(['active', 'reserved', 'deprecated'])
          .meta({ description: 'Operational status of this range' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(IPRangeSchema),
  getIpamIpRangesIdAvailableIps: oc
    .route({ method: 'GET', path: '/ipam/ip-ranges/{id}/available-ips/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(AvailableIPSchema)),
  postIpamIpRangesIdAvailableIps: oc
    .route({
      method: 'POST',
      path: '/ipam/ip-ranges/{id}/available-ips/',
      tags: ['ipam'],
      successStatus: 201,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        address: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        family: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(z.array(IPAddressSchema)),
  getIpamL2vpnTerminations: oc
    .route({ method: 'GET', path: '/ipam/l2vpn-terminations/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        assigned_object_type_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        l2vpn_id: z.string().exactOptional(),
        l2vpn: z.string().exactOptional(),
        region: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        interface: z.string().exactOptional(),
        interface_id: z.string().exactOptional(),
        vminterface: z.string().exactOptional(),
        vminterface_id: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        vlan_vid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vlan_id: z.string().exactOptional(),
        assigned_object_type: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        assigned_object_type_id__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        l2vpn_id__n: z.string().exactOptional(),
        l2vpn__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        virtual_machine__n: z.string().exactOptional(),
        virtual_machine_id__n: z.string().exactOptional(),
        interface__n: z.string().exactOptional(),
        interface_id__n: z.string().exactOptional(),
        vminterface__n: z.string().exactOptional(),
        vminterface_id__n: z.string().exactOptional(),
        vlan__n: z.string().exactOptional(),
        vlan_vid__n: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vlan_vid__lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vlan_vid__lt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vlan_vid__gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vlan_vid__gt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vlan_id__n: z.string().exactOptional(),
        assigned_object_type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(L2VPNTerminationSchema),
      }),
    ),
  postIpamL2vpnTerminations: oc
    .route({
      method: 'POST',
      path: '/ipam/l2vpn-terminations/',
      tags: ['ipam'],
      successStatus: 201,
    })
    .input(WritableL2VPNTerminationSchema)
    .output(L2VPNTerminationSchema),
  putIpamL2vpnTerminations: oc
    .route({ method: 'PUT', path: '/ipam/l2vpn-terminations/', tags: ['ipam'] })
    .input(WritableL2VPNTerminationSchema)
    .output(L2VPNTerminationSchema),
  deleteIpamL2vpnTerminations: oc.route({
    method: 'DELETE',
    path: '/ipam/l2vpn-terminations/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamL2vpnTerminations: oc
    .route({ method: 'PATCH', path: '/ipam/l2vpn-terminations/', tags: ['ipam'] })
    .input(WritableL2VPNTerminationSchema)
    .output(L2VPNTerminationSchema),
  getIpamL2vpnTerminationsId: oc
    .route({ method: 'GET', path: '/ipam/l2vpn-terminations/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(L2VPNTerminationSchema),
  putIpamL2vpnTerminationsId: oc
    .route({ method: 'PUT', path: '/ipam/l2vpn-terminations/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
        assigned_object_id: z.int().min(0).max(9223372036854776000),
        assigned_object_type: z.string(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        l2vpn: z.int(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(L2VPNTerminationSchema),
  deleteIpamL2vpnTerminationsId: oc
    .route({
      method: 'DELETE',
      path: '/ipam/l2vpn-terminations/{id}/',
      tags: ['ipam'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamL2vpnTerminationsId: oc
    .route({ method: 'PATCH', path: '/ipam/l2vpn-terminations/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
        assigned_object_id: z.int().min(0).max(9223372036854776000),
        assigned_object_type: z.string(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        l2vpn: z.int(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(L2VPNTerminationSchema),
  getIpamL2vpns: oc
    .route({ method: 'GET', path: '/ipam/l2vpns/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        identifier: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        type: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        import_target_id: z.string().exactOptional(),
        import_target: z.string().exactOptional(),
        export_target_id: z.string().exactOptional(),
        export_target: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        identifier__n: z.string().exactOptional(),
        identifier__lte: z.string().exactOptional(),
        identifier__lt: z.string().exactOptional(),
        identifier__gte: z.string().exactOptional(),
        identifier__gt: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        import_target_id__n: z.string().exactOptional(),
        import_target__n: z.string().exactOptional(),
        export_target_id__n: z.string().exactOptional(),
        export_target__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(L2VPNSchema),
      }),
    ),
  postIpamL2vpns: oc
    .route({ method: 'POST', path: '/ipam/l2vpns/', tags: ['ipam'], successStatus: 201 })
    .input(WritableL2VPNSchema)
    .output(L2VPNSchema),
  putIpamL2vpns: oc
    .route({ method: 'PUT', path: '/ipam/l2vpns/', tags: ['ipam'] })
    .input(WritableL2VPNSchema)
    .output(L2VPNSchema),
  deleteIpamL2vpns: oc.route({
    method: 'DELETE',
    path: '/ipam/l2vpns/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamL2vpns: oc
    .route({ method: 'PATCH', path: '/ipam/l2vpns/', tags: ['ipam'] })
    .input(WritableL2VPNSchema)
    .output(L2VPNSchema),
  getIpamL2vpnsId: oc
    .route({ method: 'GET', path: '/ipam/l2vpns/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(L2VPNSchema),
  putIpamL2vpnsId: oc
    .route({ method: 'PUT', path: '/ipam/l2vpns/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        export_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        identifier: z
          .int()
          .min(-9223372036854776000)
          .max(9223372036854776000)
          .nullable()
          .exactOptional(),
        import_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z.enum([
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
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(L2VPNSchema),
  deleteIpamL2vpnsId: oc
    .route({ method: 'DELETE', path: '/ipam/l2vpns/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamL2vpnsId: oc
    .route({ method: 'PATCH', path: '/ipam/l2vpns/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        export_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        identifier: z
          .int()
          .min(-9223372036854776000)
          .max(9223372036854776000)
          .nullable()
          .exactOptional(),
        import_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z.enum([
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
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(L2VPNSchema),
  getIpamPrefixes: oc
    .route({ method: 'GET', path: '/ipam/prefixes/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        is_pool: z.string().exactOptional(),
        mark_utilized: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        family: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        prefix: z.string().exactOptional(),
        within: z.string().exactOptional(),
        within_include: z.string().exactOptional(),
        contains: z.string().exactOptional(),
        depth: z.string().exactOptional(),
        children: z.string().exactOptional(),
        mask_length: z.string().exactOptional(),
        mask_length__gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        mask_length__lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vrf_id: z.string().exactOptional(),
        vrf: z.string().exactOptional(),
        present_in_vrf_id: z.string().exactOptional(),
        present_in_vrf: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        vlan_id: z.string().exactOptional(),
        vlan_vid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        status: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        depth__n: z.string().exactOptional(),
        depth__lte: z.string().exactOptional(),
        depth__lt: z.string().exactOptional(),
        depth__gte: z.string().exactOptional(),
        depth__gt: z.string().exactOptional(),
        children__n: z.string().exactOptional(),
        children__lte: z.string().exactOptional(),
        children__lt: z.string().exactOptional(),
        children__gte: z.string().exactOptional(),
        children__gt: z.string().exactOptional(),
        vrf_id__n: z.string().exactOptional(),
        vrf__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        vlan_id__n: z.string().exactOptional(),
        vlan_vid__n: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vlan_vid__lte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vlan_vid__lt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vlan_vid__gte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vlan_vid__gt: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(PrefixSchema),
      }),
    ),
  postIpamPrefixes: oc
    .route({ method: 'POST', path: '/ipam/prefixes/', tags: ['ipam'], successStatus: 201 })
    .input(WritablePrefixSchema)
    .output(PrefixSchema),
  putIpamPrefixes: oc
    .route({ method: 'PUT', path: '/ipam/prefixes/', tags: ['ipam'] })
    .input(WritablePrefixSchema)
    .output(PrefixSchema),
  deleteIpamPrefixes: oc.route({
    method: 'DELETE',
    path: '/ipam/prefixes/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamPrefixes: oc
    .route({ method: 'PATCH', path: '/ipam/prefixes/', tags: ['ipam'] })
    .input(WritablePrefixSchema)
    .output(PrefixSchema),
  getIpamPrefixesId: oc
    .route({ method: 'GET', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(PrefixSchema),
  putIpamPrefixesId: oc
    .route({ method: 'PUT', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        children: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        is_pool: z
          .boolean()
          .meta({ description: 'All IP addresses within this prefix are considered usable' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        mark_utilized: z.boolean().meta({ description: 'Treat as 100% utilized' }).exactOptional(),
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
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan: z.int().nullable().exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(PrefixSchema),
  deleteIpamPrefixesId: oc
    .route({ method: 'DELETE', path: '/ipam/prefixes/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamPrefixesId: oc
    .route({ method: 'PATCH', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        children: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        is_pool: z
          .boolean()
          .meta({ description: 'All IP addresses within this prefix are considered usable' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        mark_utilized: z.boolean().meta({ description: 'Treat as 100% utilized' }).exactOptional(),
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
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan: z.int().nullable().exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(PrefixSchema),
  getIpamPrefixesIdAvailableIps: oc
    .route({ method: 'GET', path: '/ipam/prefixes/{id}/available-ips/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(AvailableIPSchema)),
  postIpamPrefixesIdAvailableIps: oc
    .route({
      method: 'POST',
      path: '/ipam/prefixes/{id}/available-ips/',
      tags: ['ipam'],
      successStatus: 201,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        address: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        family: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(z.array(IPAddressSchema)),
  getIpamPrefixesIdAvailablePrefixes: oc
    .route({ method: 'GET', path: '/ipam/prefixes/{id}/available-prefixes/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(AvailablePrefixSchema)),
  postIpamPrefixesIdAvailablePrefixes: oc
    .route({
      method: 'POST',
      path: '/ipam/prefixes/{id}/available-prefixes/',
      tags: ['ipam'],
      successStatus: 201,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        prefix_length: z.int(),
      }),
    )
    .output(z.array(PrefixSchema)),
  getIpamRirs: oc
    .route({ method: 'GET', path: '/ipam/rirs/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        is_private: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(RIRSchema),
      }),
    ),
  postIpamRirs: oc
    .route({ method: 'POST', path: '/ipam/rirs/', tags: ['ipam'], successStatus: 201 })
    .input(RIRSchema)
    .output(RIRSchema),
  putIpamRirs: oc
    .route({ method: 'PUT', path: '/ipam/rirs/', tags: ['ipam'] })
    .input(RIRSchema)
    .output(RIRSchema),
  deleteIpamRirs: oc.route({
    method: 'DELETE',
    path: '/ipam/rirs/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamRirs: oc
    .route({ method: 'PATCH', path: '/ipam/rirs/', tags: ['ipam'] })
    .input(RIRSchema)
    .output(RIRSchema),
  getIpamRirsId: oc
    .route({ method: 'GET', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RIRSchema),
  putIpamRirsId: oc
    .route({ method: 'PUT', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        aggregate_count: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        is_private: z
          .boolean()
          .meta({ description: 'IP space managed by this RIR is considered private' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RIRSchema),
  deleteIpamRirsId: oc
    .route({ method: 'DELETE', path: '/ipam/rirs/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamRirsId: oc
    .route({ method: 'PATCH', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        aggregate_count: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        is_private: z
          .boolean()
          .meta({ description: 'IP space managed by this RIR is considered private' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RIRSchema),
  getIpamRoles: oc
    .route({ method: 'GET', path: '/ipam/roles/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(RoleSchema),
      }),
    ),
  postIpamRoles: oc
    .route({ method: 'POST', path: '/ipam/roles/', tags: ['ipam'], successStatus: 201 })
    .input(RoleSchema)
    .output(RoleSchema),
  putIpamRoles: oc
    .route({ method: 'PUT', path: '/ipam/roles/', tags: ['ipam'] })
    .input(RoleSchema)
    .output(RoleSchema),
  deleteIpamRoles: oc.route({
    method: 'DELETE',
    path: '/ipam/roles/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamRoles: oc
    .route({ method: 'PATCH', path: '/ipam/roles/', tags: ['ipam'] })
    .input(RoleSchema)
    .output(RoleSchema),
  getIpamRolesId: oc
    .route({ method: 'GET', path: '/ipam/roles/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RoleSchema),
  putIpamRolesId: oc
    .route({ method: 'PUT', path: '/ipam/roles/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(RoleSchema),
  deleteIpamRolesId: oc
    .route({ method: 'DELETE', path: '/ipam/roles/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamRolesId: oc
    .route({ method: 'PATCH', path: '/ipam/roles/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(RoleSchema),
  getIpamRouteTargets: oc
    .route({ method: 'GET', path: '/ipam/route-targets/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        importing_vrf_id: z.string().exactOptional(),
        importing_vrf: z.string().exactOptional(),
        exporting_vrf_id: z.string().exactOptional(),
        exporting_vrf: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        importing_vrf_id__n: z.string().exactOptional(),
        importing_vrf__n: z.string().exactOptional(),
        exporting_vrf_id__n: z.string().exactOptional(),
        exporting_vrf__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(RouteTargetSchema),
      }),
    ),
  postIpamRouteTargets: oc
    .route({ method: 'POST', path: '/ipam/route-targets/', tags: ['ipam'], successStatus: 201 })
    .input(WritableRouteTargetSchema)
    .output(RouteTargetSchema),
  putIpamRouteTargets: oc
    .route({ method: 'PUT', path: '/ipam/route-targets/', tags: ['ipam'] })
    .input(WritableRouteTargetSchema)
    .output(RouteTargetSchema),
  deleteIpamRouteTargets: oc.route({
    method: 'DELETE',
    path: '/ipam/route-targets/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamRouteTargets: oc
    .route({ method: 'PATCH', path: '/ipam/route-targets/', tags: ['ipam'] })
    .input(WritableRouteTargetSchema)
    .output(RouteTargetSchema),
  getIpamRouteTargetsId: oc
    .route({ method: 'GET', path: '/ipam/route-targets/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RouteTargetSchema),
  putIpamRouteTargetsId: oc
    .route({ method: 'PUT', path: '/ipam/route-targets/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(21)
          .meta({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RouteTargetSchema),
  deleteIpamRouteTargetsId: oc
    .route({
      method: 'DELETE',
      path: '/ipam/route-targets/{id}/',
      tags: ['ipam'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamRouteTargetsId: oc
    .route({ method: 'PATCH', path: '/ipam/route-targets/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(21)
          .meta({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RouteTargetSchema),
  getIpamServiceTemplates: oc
    .route({ method: 'GET', path: '/ipam/service-templates/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
        protocol__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ServiceTemplateSchema),
      }),
    ),
  postIpamServiceTemplates: oc
    .route({ method: 'POST', path: '/ipam/service-templates/', tags: ['ipam'], successStatus: 201 })
    .input(WritableServiceTemplateSchema)
    .output(ServiceTemplateSchema),
  putIpamServiceTemplates: oc
    .route({ method: 'PUT', path: '/ipam/service-templates/', tags: ['ipam'] })
    .input(WritableServiceTemplateSchema)
    .output(ServiceTemplateSchema),
  deleteIpamServiceTemplates: oc.route({
    method: 'DELETE',
    path: '/ipam/service-templates/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamServiceTemplates: oc
    .route({ method: 'PATCH', path: '/ipam/service-templates/', tags: ['ipam'] })
    .input(WritableServiceTemplateSchema)
    .output(ServiceTemplateSchema),
  getIpamServiceTemplatesId: oc
    .route({ method: 'GET', path: '/ipam/service-templates/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ServiceTemplateSchema),
  putIpamServiceTemplatesId: oc
    .route({ method: 'PUT', path: '/ipam/service-templates/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        ports: z.array(z.int().min(1).max(65535)),
        protocol: z.enum(['tcp', 'udp', 'sctp']),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ServiceTemplateSchema),
  deleteIpamServiceTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/ipam/service-templates/{id}/',
      tags: ['ipam'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamServiceTemplatesId: oc
    .route({ method: 'PATCH', path: '/ipam/service-templates/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        ports: z.array(z.int().min(1).max(65535)),
        protocol: z.enum(['tcp', 'udp', 'sctp']),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ServiceTemplateSchema),
  getIpamServices: oc
    .route({ method: 'GET', path: '/ipam/services/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
        ipaddress_id: z.string().exactOptional(),
        ipaddress: z.string().exactOptional(),
        port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
        protocol__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_machine_id__n: z.string().exactOptional(),
        virtual_machine__n: z.string().exactOptional(),
        ipaddress_id__n: z.string().exactOptional(),
        ipaddress__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ServiceSchema),
      }),
    ),
  postIpamServices: oc
    .route({ method: 'POST', path: '/ipam/services/', tags: ['ipam'], successStatus: 201 })
    .input(WritableServiceSchema)
    .output(ServiceSchema),
  putIpamServices: oc
    .route({ method: 'PUT', path: '/ipam/services/', tags: ['ipam'] })
    .input(WritableServiceSchema)
    .output(ServiceSchema),
  deleteIpamServices: oc.route({
    method: 'DELETE',
    path: '/ipam/services/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamServices: oc
    .route({ method: 'PATCH', path: '/ipam/services/', tags: ['ipam'] })
    .input(WritableServiceSchema)
    .output(ServiceSchema),
  getIpamServicesId: oc
    .route({ method: 'GET', path: '/ipam/services/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ServiceSchema),
  putIpamServicesId: oc
    .route({ method: 'PUT', path: '/ipam/services/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        ipaddresses: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        ports: z.array(z.int().min(1).max(65535)),
        protocol: z.enum(['tcp', 'udp', 'sctp']),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtual_machine: z.int().nullable().exactOptional(),
      }),
    )
    .output(ServiceSchema),
  deleteIpamServicesId: oc
    .route({ method: 'DELETE', path: '/ipam/services/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamServicesId: oc
    .route({ method: 'PATCH', path: '/ipam/services/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        ipaddresses: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        ports: z.array(z.int().min(1).max(65535)),
        protocol: z.enum(['tcp', 'udp', 'sctp']),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtual_machine: z.int().nullable().exactOptional(),
      }),
    )
    .output(ServiceSchema),
  getIpamVlanGroups: oc
    .route({ method: 'GET', path: '/ipam/vlan-groups/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        min_vid: z.string().exactOptional(),
        max_vid: z.string().exactOptional(),
        description: z.string().exactOptional(),
        scope_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        scope_type: z.string().exactOptional(),
        region: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sitegroup: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        site: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        location: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        rack: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        clustergroup: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        cluster: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
        min_vid__n: z.string().exactOptional(),
        min_vid__lte: z.string().exactOptional(),
        min_vid__lt: z.string().exactOptional(),
        min_vid__gte: z.string().exactOptional(),
        min_vid__gt: z.string().exactOptional(),
        max_vid__n: z.string().exactOptional(),
        max_vid__lte: z.string().exactOptional(),
        max_vid__lt: z.string().exactOptional(),
        max_vid__gte: z.string().exactOptional(),
        max_vid__gt: z.string().exactOptional(),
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
        scope_id__n: z.string().exactOptional(),
        scope_id__lte: z.string().exactOptional(),
        scope_id__lt: z.string().exactOptional(),
        scope_id__gte: z.string().exactOptional(),
        scope_id__gt: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        scope_type__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(VLANGroupSchema),
      }),
    ),
  postIpamVlanGroups: oc
    .route({ method: 'POST', path: '/ipam/vlan-groups/', tags: ['ipam'], successStatus: 201 })
    .input(VLANGroupSchema)
    .output(VLANGroupSchema),
  putIpamVlanGroups: oc
    .route({ method: 'PUT', path: '/ipam/vlan-groups/', tags: ['ipam'] })
    .input(VLANGroupSchema)
    .output(VLANGroupSchema),
  deleteIpamVlanGroups: oc.route({
    method: 'DELETE',
    path: '/ipam/vlan-groups/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamVlanGroups: oc
    .route({ method: 'PATCH', path: '/ipam/vlan-groups/', tags: ['ipam'] })
    .input(VLANGroupSchema)
    .output(VLANGroupSchema),
  getIpamVlanGroupsId: oc
    .route({ method: 'GET', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(VLANGroupSchema),
  putIpamVlanGroupsId: oc
    .route({ method: 'PUT', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        max_vid: z
          .int()
          .min(1)
          .max(4094)
          .meta({ description: 'Highest permissible ID of a child VLAN' })
          .exactOptional(),
        min_vid: z
          .int()
          .min(1)
          .max(4094)
          .meta({ description: 'Lowest permissible ID of a child VLAN' })
          .exactOptional(),
        name: z.string().min(1).max(100),
        scope: z.object({}).meta({ readOnly: true }).exactOptional(),
        scope_id: z.int().nullable().exactOptional(),
        scope_type: z.string().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VLANGroupSchema),
  deleteIpamVlanGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/ipam/vlan-groups/{id}/',
      tags: ['ipam'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamVlanGroupsId: oc
    .route({ method: 'PATCH', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        max_vid: z
          .int()
          .min(1)
          .max(4094)
          .meta({ description: 'Highest permissible ID of a child VLAN' })
          .exactOptional(),
        min_vid: z
          .int()
          .min(1)
          .max(4094)
          .meta({ description: 'Lowest permissible ID of a child VLAN' })
          .exactOptional(),
        name: z.string().min(1).max(100),
        scope: z.object({}).meta({ readOnly: true }).exactOptional(),
        scope_id: z.int().nullable().exactOptional(),
        scope_type: z.string().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VLANGroupSchema),
  getIpamVlanGroupsIdAvailableVlans: oc
    .route({ method: 'GET', path: '/ipam/vlan-groups/{id}/available-vlans/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(AvailableVLANSchema)),
  postIpamVlanGroupsIdAvailableVlans: oc
    .route({
      method: 'POST',
      path: '/ipam/vlan-groups/{id}/available-vlans/',
      tags: ['ipam'],
      successStatus: 201,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(64),
        role: z.int().nullable().exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
      }),
    )
    .output(z.array(VLANSchema)),
  getIpamVlans: oc
    .route({ method: 'GET', path: '/ipam/vlans/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        vid: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        status: z.string().exactOptional(),
        available_on_device: z.string().exactOptional(),
        available_on_virtualmachine: z.string().exactOptional(),
        l2vpn_id: z.string().exactOptional(),
        l2vpn: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        l2vpn_id__n: z.string().exactOptional(),
        l2vpn__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(VLANSchema),
      }),
    ),
  postIpamVlans: oc
    .route({ method: 'POST', path: '/ipam/vlans/', tags: ['ipam'], successStatus: 201 })
    .input(WritableVLANSchema)
    .output(VLANSchema),
  putIpamVlans: oc
    .route({ method: 'PUT', path: '/ipam/vlans/', tags: ['ipam'] })
    .input(WritableVLANSchema)
    .output(VLANSchema),
  deleteIpamVlans: oc.route({
    method: 'DELETE',
    path: '/ipam/vlans/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamVlans: oc
    .route({ method: 'PATCH', path: '/ipam/vlans/', tags: ['ipam'] })
    .input(WritableVLANSchema)
    .output(VLANSchema),
  getIpamVlansId: oc
    .route({ method: 'GET', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(VLANSchema),
  putIpamVlansId: oc
    .route({ method: 'PUT', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(64),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        role: z.int().nullable().exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vid: z.int().min(1).max(4094),
      }),
    )
    .output(VLANSchema),
  deleteIpamVlansId: oc
    .route({ method: 'DELETE', path: '/ipam/vlans/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamVlansId: oc
    .route({ method: 'PATCH', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(64),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        role: z.int().nullable().exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vid: z.int().min(1).max(4094),
      }),
    )
    .output(VLANSchema),
  getIpamVrfs: oc
    .route({ method: 'GET', path: '/ipam/vrfs/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        rd: z.string().exactOptional(),
        enforce_unique: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        import_target_id: z.string().exactOptional(),
        import_target: z.string().exactOptional(),
        export_target_id: z.string().exactOptional(),
        export_target: z.string().exactOptional(),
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
        rd__n: z.string().exactOptional(),
        rd__ic: z.string().exactOptional(),
        rd__nic: z.string().exactOptional(),
        rd__iew: z.string().exactOptional(),
        rd__niew: z.string().exactOptional(),
        rd__isw: z.string().exactOptional(),
        rd__nisw: z.string().exactOptional(),
        rd__ie: z.string().exactOptional(),
        rd__nie: z.string().exactOptional(),
        rd__empty: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        import_target_id__n: z.string().exactOptional(),
        import_target__n: z.string().exactOptional(),
        export_target_id__n: z.string().exactOptional(),
        export_target__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(VRFSchema),
      }),
    ),
  postIpamVrfs: oc
    .route({ method: 'POST', path: '/ipam/vrfs/', tags: ['ipam'], successStatus: 201 })
    .input(WritableVRFSchema)
    .output(VRFSchema),
  putIpamVrfs: oc
    .route({ method: 'PUT', path: '/ipam/vrfs/', tags: ['ipam'] })
    .input(WritableVRFSchema)
    .output(VRFSchema),
  deleteIpamVrfs: oc.route({
    method: 'DELETE',
    path: '/ipam/vrfs/',
    tags: ['ipam'],
    successStatus: 204,
  }),
  patchIpamVrfs: oc
    .route({ method: 'PATCH', path: '/ipam/vrfs/', tags: ['ipam'] })
    .input(WritableVRFSchema)
    .output(VRFSchema),
  getIpamVrfsId: oc
    .route({ method: 'GET', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(VRFSchema),
  putIpamVrfsId: oc
    .route({ method: 'PUT', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enforce_unique: z
          .boolean()
          .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
          .exactOptional(),
        export_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        import_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rd: z
          .string()
          .max(21)
          .nullable()
          .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VRFSchema),
  deleteIpamVrfsId: oc
    .route({ method: 'DELETE', path: '/ipam/vrfs/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchIpamVrfsId: oc
    .route({ method: 'PATCH', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enforce_unique: z
          .boolean()
          .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
          .exactOptional(),
        export_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        import_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rd: z
          .string()
          .max(21)
          .nullable()
          .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VRFSchema),
  getStatus: oc.route({
    method: 'GET',
    path: '/status/',
    tags: ['status'],
    description:
      "A lightweight read-only endpoint for conveying NetBox's current operational status.",
  }),
  getTenancyContactAssignments: oc
    .route({ method: 'GET', path: '/tenancy/contact-assignments/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        object_id: z.string().exactOptional(),
        priority: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        contact_id: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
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
        priority__n: z.string().exactOptional(),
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
        content_type__n: z.string().exactOptional(),
        contact_id__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ContactAssignmentSchema),
      }),
    ),
  postTenancyContactAssignments: oc
    .route({
      method: 'POST',
      path: '/tenancy/contact-assignments/',
      tags: ['tenancy'],
      successStatus: 201,
    })
    .input(WritableContactAssignmentSchema)
    .output(ContactAssignmentSchema),
  putTenancyContactAssignments: oc
    .route({ method: 'PUT', path: '/tenancy/contact-assignments/', tags: ['tenancy'] })
    .input(WritableContactAssignmentSchema)
    .output(ContactAssignmentSchema),
  deleteTenancyContactAssignments: oc.route({
    method: 'DELETE',
    path: '/tenancy/contact-assignments/',
    tags: ['tenancy'],
    successStatus: 204,
  }),
  patchTenancyContactAssignments: oc
    .route({ method: 'PATCH', path: '/tenancy/contact-assignments/', tags: ['tenancy'] })
    .input(WritableContactAssignmentSchema)
    .output(ContactAssignmentSchema),
  getTenancyContactAssignmentsId: oc
    .route({ method: 'GET', path: '/tenancy/contact-assignments/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ContactAssignmentSchema),
  putTenancyContactAssignmentsId: oc
    .route({ method: 'PUT', path: '/tenancy/contact-assignments/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        contact: z.int(),
        content_type: z.string(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        object: z.object({}).meta({ readOnly: true }).exactOptional(),
        object_id: z.int().min(0).max(9223372036854776000),
        priority: z.enum(['primary', 'secondary', 'tertiary', 'inactive']).exactOptional(),
        role: z.int(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactAssignmentSchema),
  deleteTenancyContactAssignmentsId: oc
    .route({
      method: 'DELETE',
      path: '/tenancy/contact-assignments/{id}/',
      tags: ['tenancy'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchTenancyContactAssignmentsId: oc
    .route({ method: 'PATCH', path: '/tenancy/contact-assignments/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        contact: z.int(),
        content_type: z.string(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        object: z.object({}).meta({ readOnly: true }).exactOptional(),
        object_id: z.int().min(0).max(9223372036854776000),
        priority: z.enum(['primary', 'secondary', 'tertiary', 'inactive']).exactOptional(),
        role: z.int(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactAssignmentSchema),
  getTenancyContactGroups: oc
    .route({ method: 'GET', path: '/tenancy/contact-groups/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ContactGroupSchema),
      }),
    ),
  postTenancyContactGroups: oc
    .route({
      method: 'POST',
      path: '/tenancy/contact-groups/',
      tags: ['tenancy'],
      successStatus: 201,
    })
    .input(WritableContactGroupSchema)
    .output(ContactGroupSchema),
  putTenancyContactGroups: oc
    .route({ method: 'PUT', path: '/tenancy/contact-groups/', tags: ['tenancy'] })
    .input(WritableContactGroupSchema)
    .output(ContactGroupSchema),
  deleteTenancyContactGroups: oc.route({
    method: 'DELETE',
    path: '/tenancy/contact-groups/',
    tags: ['tenancy'],
    successStatus: 204,
  }),
  patchTenancyContactGroups: oc
    .route({ method: 'PATCH', path: '/tenancy/contact-groups/', tags: ['tenancy'] })
    .input(WritableContactGroupSchema)
    .output(ContactGroupSchema),
  getTenancyContactGroupsId: oc
    .route({ method: 'GET', path: '/tenancy/contact-groups/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ContactGroupSchema),
  putTenancyContactGroupsId: oc
    .route({ method: 'PUT', path: '/tenancy/contact-groups/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        contact_count: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parent: z.int().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactGroupSchema),
  deleteTenancyContactGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/tenancy/contact-groups/{id}/',
      tags: ['tenancy'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchTenancyContactGroupsId: oc
    .route({ method: 'PATCH', path: '/tenancy/contact-groups/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        contact_count: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parent: z.int().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactGroupSchema),
  getTenancyContactRoles: oc
    .route({ method: 'GET', path: '/tenancy/contact-roles/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ContactRoleSchema),
      }),
    ),
  postTenancyContactRoles: oc
    .route({
      method: 'POST',
      path: '/tenancy/contact-roles/',
      tags: ['tenancy'],
      successStatus: 201,
    })
    .input(ContactRoleSchema)
    .output(ContactRoleSchema),
  putTenancyContactRoles: oc
    .route({ method: 'PUT', path: '/tenancy/contact-roles/', tags: ['tenancy'] })
    .input(ContactRoleSchema)
    .output(ContactRoleSchema),
  deleteTenancyContactRoles: oc.route({
    method: 'DELETE',
    path: '/tenancy/contact-roles/',
    tags: ['tenancy'],
    successStatus: 204,
  }),
  patchTenancyContactRoles: oc
    .route({ method: 'PATCH', path: '/tenancy/contact-roles/', tags: ['tenancy'] })
    .input(ContactRoleSchema)
    .output(ContactRoleSchema),
  getTenancyContactRolesId: oc
    .route({ method: 'GET', path: '/tenancy/contact-roles/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ContactRoleSchema),
  putTenancyContactRolesId: oc
    .route({ method: 'PUT', path: '/tenancy/contact-roles/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactRoleSchema),
  deleteTenancyContactRolesId: oc
    .route({
      method: 'DELETE',
      path: '/tenancy/contact-roles/{id}/',
      tags: ['tenancy'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchTenancyContactRolesId: oc
    .route({ method: 'PATCH', path: '/tenancy/contact-roles/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactRoleSchema),
  getTenancyContacts: oc
    .route({ method: 'GET', path: '/tenancy/contacts/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        title: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        email: z.string().exactOptional(),
        address: z.string().exactOptional(),
        link: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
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
        title__n: z.string().exactOptional(),
        title__ic: z.string().exactOptional(),
        title__nic: z.string().exactOptional(),
        title__iew: z.string().exactOptional(),
        title__niew: z.string().exactOptional(),
        title__isw: z.string().exactOptional(),
        title__nisw: z.string().exactOptional(),
        title__ie: z.string().exactOptional(),
        title__nie: z.string().exactOptional(),
        title__empty: z.string().exactOptional(),
        phone__n: z.string().exactOptional(),
        phone__ic: z.string().exactOptional(),
        phone__nic: z.string().exactOptional(),
        phone__iew: z.string().exactOptional(),
        phone__niew: z.string().exactOptional(),
        phone__isw: z.string().exactOptional(),
        phone__nisw: z.string().exactOptional(),
        phone__ie: z.string().exactOptional(),
        phone__nie: z.string().exactOptional(),
        phone__empty: z.string().exactOptional(),
        email__n: z.string().exactOptional(),
        email__ic: z.string().exactOptional(),
        email__nic: z.string().exactOptional(),
        email__iew: z.string().exactOptional(),
        email__niew: z.string().exactOptional(),
        email__isw: z.string().exactOptional(),
        email__nisw: z.string().exactOptional(),
        email__ie: z.string().exactOptional(),
        email__nie: z.string().exactOptional(),
        email__empty: z.string().exactOptional(),
        address__n: z.string().exactOptional(),
        address__ic: z.string().exactOptional(),
        address__nic: z.string().exactOptional(),
        address__iew: z.string().exactOptional(),
        address__niew: z.string().exactOptional(),
        address__isw: z.string().exactOptional(),
        address__nisw: z.string().exactOptional(),
        address__ie: z.string().exactOptional(),
        address__nie: z.string().exactOptional(),
        address__empty: z.string().exactOptional(),
        link__n: z.string().exactOptional(),
        link__ic: z.string().exactOptional(),
        link__nic: z.string().exactOptional(),
        link__iew: z.string().exactOptional(),
        link__niew: z.string().exactOptional(),
        link__isw: z.string().exactOptional(),
        link__nisw: z.string().exactOptional(),
        link__ie: z.string().exactOptional(),
        link__nie: z.string().exactOptional(),
        link__empty: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ContactSchema),
      }),
    ),
  postTenancyContacts: oc
    .route({ method: 'POST', path: '/tenancy/contacts/', tags: ['tenancy'], successStatus: 201 })
    .input(WritableContactSchema)
    .output(ContactSchema),
  putTenancyContacts: oc
    .route({ method: 'PUT', path: '/tenancy/contacts/', tags: ['tenancy'] })
    .input(WritableContactSchema)
    .output(ContactSchema),
  deleteTenancyContacts: oc.route({
    method: 'DELETE',
    path: '/tenancy/contacts/',
    tags: ['tenancy'],
    successStatus: 204,
  }),
  patchTenancyContacts: oc
    .route({ method: 'PATCH', path: '/tenancy/contacts/', tags: ['tenancy'] })
    .input(WritableContactSchema)
    .output(ContactSchema),
  getTenancyContactsId: oc
    .route({ method: 'GET', path: '/tenancy/contacts/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ContactSchema),
  putTenancyContactsId: oc
    .route({ method: 'PUT', path: '/tenancy/contacts/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        address: z.string().max(200).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        email: z.email().max(254).exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link: z.url().max(200).exactOptional(),
        name: z.string().min(1).max(100),
        phone: z.string().max(50).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        title: z.string().max(100).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactSchema),
  deleteTenancyContactsId: oc
    .route({
      method: 'DELETE',
      path: '/tenancy/contacts/{id}/',
      tags: ['tenancy'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchTenancyContactsId: oc
    .route({ method: 'PATCH', path: '/tenancy/contacts/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        address: z.string().max(200).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        email: z.email().max(254).exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link: z.url().max(200).exactOptional(),
        name: z.string().min(1).max(100),
        phone: z.string().max(50).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        title: z.string().max(100).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactSchema),
  getTenancyTenantGroups: oc
    .route({ method: 'GET', path: '/tenancy/tenant-groups/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(TenantGroupSchema),
      }),
    ),
  postTenancyTenantGroups: oc
    .route({
      method: 'POST',
      path: '/tenancy/tenant-groups/',
      tags: ['tenancy'],
      successStatus: 201,
    })
    .input(WritableTenantGroupSchema)
    .output(TenantGroupSchema),
  putTenancyTenantGroups: oc
    .route({ method: 'PUT', path: '/tenancy/tenant-groups/', tags: ['tenancy'] })
    .input(WritableTenantGroupSchema)
    .output(TenantGroupSchema),
  deleteTenancyTenantGroups: oc.route({
    method: 'DELETE',
    path: '/tenancy/tenant-groups/',
    tags: ['tenancy'],
    successStatus: 204,
  }),
  patchTenancyTenantGroups: oc
    .route({ method: 'PATCH', path: '/tenancy/tenant-groups/', tags: ['tenancy'] })
    .input(WritableTenantGroupSchema)
    .output(TenantGroupSchema),
  getTenancyTenantGroupsId: oc
    .route({ method: 'GET', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(TenantGroupSchema),
  putTenancyTenantGroupsId: oc
    .route({ method: 'PUT', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parent: z.int().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(TenantGroupSchema),
  deleteTenancyTenantGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/tenancy/tenant-groups/{id}/',
      tags: ['tenancy'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchTenancyTenantGroupsId: oc
    .route({ method: 'PATCH', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parent: z.int().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(TenantGroupSchema),
  getTenancyTenants: oc
    .route({ method: 'GET', path: '/tenancy/tenants/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(TenantSchema),
      }),
    ),
  postTenancyTenants: oc
    .route({ method: 'POST', path: '/tenancy/tenants/', tags: ['tenancy'], successStatus: 201 })
    .input(WritableTenantSchema)
    .output(TenantSchema),
  putTenancyTenants: oc
    .route({ method: 'PUT', path: '/tenancy/tenants/', tags: ['tenancy'] })
    .input(WritableTenantSchema)
    .output(TenantSchema),
  deleteTenancyTenants: oc.route({
    method: 'DELETE',
    path: '/tenancy/tenants/',
    tags: ['tenancy'],
    successStatus: 204,
  }),
  patchTenancyTenants: oc
    .route({ method: 'PATCH', path: '/tenancy/tenants/', tags: ['tenancy'] })
    .input(WritableTenantSchema)
    .output(TenantSchema),
  getTenancyTenantsId: oc
    .route({ method: 'GET', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(TenantSchema),
  putTenancyTenantsId: oc
    .route({ method: 'PUT', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
        vrf_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(TenantSchema),
  deleteTenancyTenantsId: oc
    .route({
      method: 'DELETE',
      path: '/tenancy/tenants/{id}/',
      tags: ['tenancy'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchTenancyTenantsId: oc
    .route({ method: 'PATCH', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
        vrf_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(TenantSchema),
  getUsersConfig: oc.route({
    method: 'GET',
    path: '/users/config/',
    tags: ['users'],
    description: 'Return the UserConfig for the currently authenticated User.',
  }),
  getUsersGroups: oc
    .route({ method: 'GET', path: '/users/groups/', tags: ['users'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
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
        name__empty: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(GroupSchema),
      }),
    ),
  postUsersGroups: oc
    .route({ method: 'POST', path: '/users/groups/', tags: ['users'], successStatus: 201 })
    .input(GroupSchema)
    .output(GroupSchema),
  putUsersGroups: oc
    .route({ method: 'PUT', path: '/users/groups/', tags: ['users'] })
    .input(GroupSchema)
    .output(GroupSchema),
  deleteUsersGroups: oc.route({
    method: 'DELETE',
    path: '/users/groups/',
    tags: ['users'],
    successStatus: 204,
  }),
  patchUsersGroups: oc
    .route({ method: 'PATCH', path: '/users/groups/', tags: ['users'] })
    .input(GroupSchema)
    .output(GroupSchema),
  getUsersGroupsId: oc
    .route({ method: 'GET', path: '/users/groups/{id}/', tags: ['users'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(GroupSchema),
  putUsersGroupsId: oc
    .route({ method: 'PUT', path: '/users/groups/{id}/', tags: ['users'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(150),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(GroupSchema),
  deleteUsersGroupsId: oc
    .route({ method: 'DELETE', path: '/users/groups/{id}/', tags: ['users'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchUsersGroupsId: oc
    .route({ method: 'PATCH', path: '/users/groups/{id}/', tags: ['users'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(150),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(GroupSchema),
  getUsersPermissions: oc
    .route({ method: 'GET', path: '/users/permissions/', tags: ['users'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        object_types: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        user: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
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
        object_types__n: z.string().exactOptional(),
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
        user_id__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ObjectPermissionSchema),
      }),
    ),
  postUsersPermissions: oc
    .route({ method: 'POST', path: '/users/permissions/', tags: ['users'], successStatus: 201 })
    .input(WritableObjectPermissionSchema)
    .output(ObjectPermissionSchema),
  putUsersPermissions: oc
    .route({ method: 'PUT', path: '/users/permissions/', tags: ['users'] })
    .input(WritableObjectPermissionSchema)
    .output(ObjectPermissionSchema),
  deleteUsersPermissions: oc.route({
    method: 'DELETE',
    path: '/users/permissions/',
    tags: ['users'],
    successStatus: 204,
  }),
  patchUsersPermissions: oc
    .route({ method: 'PATCH', path: '/users/permissions/', tags: ['users'] })
    .input(WritableObjectPermissionSchema)
    .output(ObjectPermissionSchema),
  getUsersPermissionsId: oc
    .route({ method: 'GET', path: '/users/permissions/{id}/', tags: ['users'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ObjectPermissionSchema),
  putUsersPermissionsId: oc
    .route({ method: 'PUT', path: '/users/permissions/{id}/', tags: ['users'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        actions: z
          .array(z.string().min(1).max(30))
          .meta({ description: 'The list of actions granted by this permission' }),
        constraints: z
          .object({})
          .nullable()
          .meta({
            description: 'Queryset filter matching the applicable objects of the selected type(s)',
          })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        groups: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        name: z.string().min(1).max(100),
        object_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        users: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(ObjectPermissionSchema),
  deleteUsersPermissionsId: oc
    .route({
      method: 'DELETE',
      path: '/users/permissions/{id}/',
      tags: ['users'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchUsersPermissionsId: oc
    .route({ method: 'PATCH', path: '/users/permissions/{id}/', tags: ['users'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        actions: z
          .array(z.string().min(1).max(30))
          .meta({ description: 'The list of actions granted by this permission' }),
        constraints: z
          .object({})
          .nullable()
          .meta({
            description: 'Queryset filter matching the applicable objects of the selected type(s)',
          })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        groups: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        name: z.string().min(1).max(100),
        object_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        users: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(ObjectPermissionSchema),
  getUsersTokens: oc
    .route({ method: 'GET', path: '/users/tokens/', tags: ['users'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        key: z.string().exactOptional(),
        write_enabled: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        user: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        expires: z.string().exactOptional(),
        expires__gte: z.string().exactOptional(),
        expires__lte: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        key__n: z.string().exactOptional(),
        key__ic: z.string().exactOptional(),
        key__nic: z.string().exactOptional(),
        key__iew: z.string().exactOptional(),
        key__niew: z.string().exactOptional(),
        key__isw: z.string().exactOptional(),
        key__nisw: z.string().exactOptional(),
        key__ie: z.string().exactOptional(),
        key__nie: z.string().exactOptional(),
        key__empty: z.string().exactOptional(),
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
        user_id__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(TokenSchema),
      }),
    ),
  postUsersTokens: oc
    .route({ method: 'POST', path: '/users/tokens/', tags: ['users'], successStatus: 201 })
    .input(WritableTokenSchema)
    .output(TokenSchema),
  putUsersTokens: oc
    .route({ method: 'PUT', path: '/users/tokens/', tags: ['users'] })
    .input(WritableTokenSchema)
    .output(TokenSchema),
  deleteUsersTokens: oc.route({
    method: 'DELETE',
    path: '/users/tokens/',
    tags: ['users'],
    successStatus: 204,
  }),
  patchUsersTokens: oc
    .route({ method: 'PATCH', path: '/users/tokens/', tags: ['users'] })
    .input(WritableTokenSchema)
    .output(TokenSchema),
  postUsersTokensProvision: oc.route({
    method: 'POST',
    path: '/users/tokens/provision/',
    tags: ['users'],
    description: 'Non-authenticated REST API endpoint via which a user may create a Token.',
    successStatus: 201,
  }),
  getUsersTokensId: oc
    .route({ method: 'GET', path: '/users/tokens/{id}/', tags: ['users'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(TokenSchema),
  putUsersTokensId: oc
    .route({ method: 'PUT', path: '/users/tokens/{id}/', tags: ['users'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        allowed_ips: z.array(IPNetworkSchema).default([]).exactOptional(),
        created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        key: z.string().length(40).exactOptional(),
        last_used: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user: z.int(),
        write_enabled: z
          .boolean()
          .meta({ description: 'Permit create/update/delete operations using this key' })
          .exactOptional(),
      }),
    )
    .output(TokenSchema),
  deleteUsersTokensId: oc
    .route({ method: 'DELETE', path: '/users/tokens/{id}/', tags: ['users'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchUsersTokensId: oc
    .route({ method: 'PATCH', path: '/users/tokens/{id}/', tags: ['users'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        allowed_ips: z.array(IPNetworkSchema).default([]).exactOptional(),
        created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        key: z.string().length(40).exactOptional(),
        last_used: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user: z.int(),
        write_enabled: z
          .boolean()
          .meta({ description: 'Permit create/update/delete operations using this key' })
          .exactOptional(),
      }),
    )
    .output(TokenSchema),
  getUsersUsers: oc
    .route({ method: 'GET', path: '/users/users/', tags: ['users'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        is_staff: z.string().exactOptional(),
        is_active: z.string().exactOptional(),
        q: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        username__n: z.string().exactOptional(),
        username__ic: z.string().exactOptional(),
        username__nic: z.string().exactOptional(),
        username__iew: z.string().exactOptional(),
        username__niew: z.string().exactOptional(),
        username__isw: z.string().exactOptional(),
        username__nisw: z.string().exactOptional(),
        username__ie: z.string().exactOptional(),
        username__nie: z.string().exactOptional(),
        username__empty: z.string().exactOptional(),
        first_name__n: z.string().exactOptional(),
        first_name__ic: z.string().exactOptional(),
        first_name__nic: z.string().exactOptional(),
        first_name__iew: z.string().exactOptional(),
        first_name__niew: z.string().exactOptional(),
        first_name__isw: z.string().exactOptional(),
        first_name__nisw: z.string().exactOptional(),
        first_name__ie: z.string().exactOptional(),
        first_name__nie: z.string().exactOptional(),
        first_name__empty: z.string().exactOptional(),
        last_name__n: z.string().exactOptional(),
        last_name__ic: z.string().exactOptional(),
        last_name__nic: z.string().exactOptional(),
        last_name__iew: z.string().exactOptional(),
        last_name__niew: z.string().exactOptional(),
        last_name__isw: z.string().exactOptional(),
        last_name__nisw: z.string().exactOptional(),
        last_name__ie: z.string().exactOptional(),
        last_name__nie: z.string().exactOptional(),
        last_name__empty: z.string().exactOptional(),
        email__n: z.string().exactOptional(),
        email__ic: z.string().exactOptional(),
        email__nic: z.string().exactOptional(),
        email__iew: z.string().exactOptional(),
        email__niew: z.string().exactOptional(),
        email__isw: z.string().exactOptional(),
        email__nisw: z.string().exactOptional(),
        email__ie: z.string().exactOptional(),
        email__nie: z.string().exactOptional(),
        email__empty: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(UserSchema),
      }),
    ),
  postUsersUsers: oc
    .route({ method: 'POST', path: '/users/users/', tags: ['users'], successStatus: 201 })
    .input(WritableUserSchema)
    .output(UserSchema),
  putUsersUsers: oc
    .route({ method: 'PUT', path: '/users/users/', tags: ['users'] })
    .input(WritableUserSchema)
    .output(UserSchema),
  deleteUsersUsers: oc.route({
    method: 'DELETE',
    path: '/users/users/',
    tags: ['users'],
    successStatus: 204,
  }),
  patchUsersUsers: oc
    .route({ method: 'PATCH', path: '/users/users/', tags: ['users'] })
    .input(WritableUserSchema)
    .output(UserSchema),
  getUsersUsersId: oc
    .route({ method: 'GET', path: '/users/users/{id}/', tags: ['users'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(UserSchema),
  putUsersUsersId: oc
    .route({ method: 'PUT', path: '/users/users/{id}/', tags: ['users'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        date_joined: z.iso.datetime({ offset: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        email: z.email().max(254).exactOptional(),
        first_name: z.string().max(150).exactOptional(),
        groups: z
          .array(
            z
              .int()
              .meta({
                description:
                  'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
              }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          })
          .exactOptional(),
        is_active: z
          .boolean()
          .meta({
            description:
              'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          })
          .exactOptional(),
        is_staff: z
          .boolean()
          .meta({ description: 'Designates whether the user can log into this admin site.' })
          .exactOptional(),
        last_name: z.string().max(150).exactOptional(),
        password: z.string().min(1).max(128),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        username: z
          .string()
          .regex(/^[\w.@+-]+$/)
          .min(1)
          .max(150)
          .meta({
            description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
          }),
      }),
    )
    .output(UserSchema),
  deleteUsersUsersId: oc
    .route({ method: 'DELETE', path: '/users/users/{id}/', tags: ['users'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchUsersUsersId: oc
    .route({ method: 'PATCH', path: '/users/users/{id}/', tags: ['users'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        date_joined: z.iso.datetime({ offset: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        email: z.email().max(254).exactOptional(),
        first_name: z.string().max(150).exactOptional(),
        groups: z
          .array(
            z
              .int()
              .meta({
                description:
                  'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
              }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          })
          .exactOptional(),
        is_active: z
          .boolean()
          .meta({
            description:
              'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          })
          .exactOptional(),
        is_staff: z
          .boolean()
          .meta({ description: 'Designates whether the user can log into this admin site.' })
          .exactOptional(),
        last_name: z.string().max(150).exactOptional(),
        password: z.string().min(1).max(128),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        username: z
          .string()
          .regex(/^[\w.@+-]+$/)
          .min(1)
          .max(150)
          .meta({
            description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
          }),
      }),
    )
    .output(UserSchema),
  getVirtualizationClusterGroups: oc
    .route({ method: 'GET', path: '/virtualization/cluster-groups/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ClusterGroupSchema),
      }),
    ),
  postVirtualizationClusterGroups: oc
    .route({
      method: 'POST',
      path: '/virtualization/cluster-groups/',
      tags: ['virtualization'],
      successStatus: 201,
    })
    .input(ClusterGroupSchema)
    .output(ClusterGroupSchema),
  putVirtualizationClusterGroups: oc
    .route({ method: 'PUT', path: '/virtualization/cluster-groups/', tags: ['virtualization'] })
    .input(ClusterGroupSchema)
    .output(ClusterGroupSchema),
  deleteVirtualizationClusterGroups: oc.route({
    method: 'DELETE',
    path: '/virtualization/cluster-groups/',
    tags: ['virtualization'],
    successStatus: 204,
  }),
  patchVirtualizationClusterGroups: oc
    .route({ method: 'PATCH', path: '/virtualization/cluster-groups/', tags: ['virtualization'] })
    .input(ClusterGroupSchema)
    .output(ClusterGroupSchema),
  getVirtualizationClusterGroupsId: oc
    .route({
      method: 'GET',
      path: '/virtualization/cluster-groups/{id}/',
      tags: ['virtualization'],
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ClusterGroupSchema),
  putVirtualizationClusterGroupsId: oc
    .route({
      method: 'PUT',
      path: '/virtualization/cluster-groups/{id}/',
      tags: ['virtualization'],
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ClusterGroupSchema),
  deleteVirtualizationClusterGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/virtualization/cluster-groups/{id}/',
      tags: ['virtualization'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchVirtualizationClusterGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/virtualization/cluster-groups/{id}/',
      tags: ['virtualization'],
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ClusterGroupSchema),
  getVirtualizationClusterTypes: oc
    .route({ method: 'GET', path: '/virtualization/cluster-types/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ClusterTypeSchema),
      }),
    ),
  postVirtualizationClusterTypes: oc
    .route({
      method: 'POST',
      path: '/virtualization/cluster-types/',
      tags: ['virtualization'],
      successStatus: 201,
    })
    .input(ClusterTypeSchema)
    .output(ClusterTypeSchema),
  putVirtualizationClusterTypes: oc
    .route({ method: 'PUT', path: '/virtualization/cluster-types/', tags: ['virtualization'] })
    .input(ClusterTypeSchema)
    .output(ClusterTypeSchema),
  deleteVirtualizationClusterTypes: oc.route({
    method: 'DELETE',
    path: '/virtualization/cluster-types/',
    tags: ['virtualization'],
    successStatus: 204,
  }),
  patchVirtualizationClusterTypes: oc
    .route({ method: 'PATCH', path: '/virtualization/cluster-types/', tags: ['virtualization'] })
    .input(ClusterTypeSchema)
    .output(ClusterTypeSchema),
  getVirtualizationClusterTypesId: oc
    .route({ method: 'GET', path: '/virtualization/cluster-types/{id}/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ClusterTypeSchema),
  putVirtualizationClusterTypesId: oc
    .route({ method: 'PUT', path: '/virtualization/cluster-types/{id}/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ClusterTypeSchema),
  deleteVirtualizationClusterTypesId: oc
    .route({
      method: 'DELETE',
      path: '/virtualization/cluster-types/{id}/',
      tags: ['virtualization'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchVirtualizationClusterTypesId: oc
    .route({
      method: 'PATCH',
      path: '/virtualization/cluster-types/{id}/',
      tags: ['virtualization'],
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ClusterTypeSchema),
  getVirtualizationClusters: oc
    .route({ method: 'GET', path: '/virtualization/clusters/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        type_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        status: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        type_id__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(ClusterSchema),
      }),
    ),
  postVirtualizationClusters: oc
    .route({
      method: 'POST',
      path: '/virtualization/clusters/',
      tags: ['virtualization'],
      successStatus: 201,
    })
    .input(WritableClusterSchema)
    .output(ClusterSchema),
  putVirtualizationClusters: oc
    .route({ method: 'PUT', path: '/virtualization/clusters/', tags: ['virtualization'] })
    .input(WritableClusterSchema)
    .output(ClusterSchema),
  deleteVirtualizationClusters: oc.route({
    method: 'DELETE',
    path: '/virtualization/clusters/',
    tags: ['virtualization'],
    successStatus: 204,
  }),
  patchVirtualizationClusters: oc
    .route({ method: 'PATCH', path: '/virtualization/clusters/', tags: ['virtualization'] })
    .input(WritableClusterSchema)
    .output(ClusterSchema),
  getVirtualizationClustersId: oc
    .route({ method: 'GET', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(ClusterSchema),
  putVirtualizationClustersId: oc
    .route({ method: 'PUT', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        site: z.int().nullable().exactOptional(),
        status: z
          .enum(['planned', 'staging', 'active', 'decommissioning', 'offline'])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z.int(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ClusterSchema),
  deleteVirtualizationClustersId: oc
    .route({
      method: 'DELETE',
      path: '/virtualization/clusters/{id}/',
      tags: ['virtualization'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchVirtualizationClustersId: oc
    .route({ method: 'PATCH', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        site: z.int().nullable().exactOptional(),
        status: z
          .enum(['planned', 'staging', 'active', 'decommissioning', 'offline'])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z.int(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ClusterSchema),
  getVirtualizationInterfaces: oc
    .route({ method: 'GET', path: '/virtualization/interfaces/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        mtu: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cluster_id: z.string().exactOptional(),
        cluster: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        bridge_id: z.string().exactOptional(),
        mac_address: z.string().exactOptional(),
        vrf_id: z.string().exactOptional(),
        vrf: z.string().exactOptional(),
        l2vpn_id: z.string().exactOptional(),
        l2vpn: z.string().exactOptional(),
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
        mtu__n: z.string().exactOptional(),
        mtu__lte: z.string().exactOptional(),
        mtu__lt: z.string().exactOptional(),
        mtu__gte: z.string().exactOptional(),
        mtu__gt: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        cluster_id__n: z.string().exactOptional(),
        cluster__n: z.string().exactOptional(),
        virtual_machine_id__n: z.string().exactOptional(),
        virtual_machine__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        bridge_id__n: z.string().exactOptional(),
        mac_address__n: z.string().exactOptional(),
        mac_address__ic: z.string().exactOptional(),
        mac_address__nic: z.string().exactOptional(),
        mac_address__iew: z.string().exactOptional(),
        mac_address__niew: z.string().exactOptional(),
        mac_address__isw: z.string().exactOptional(),
        mac_address__nisw: z.string().exactOptional(),
        mac_address__ie: z.string().exactOptional(),
        mac_address__nie: z.string().exactOptional(),
        vrf_id__n: z.string().exactOptional(),
        vrf__n: z.string().exactOptional(),
        l2vpn_id__n: z.string().exactOptional(),
        l2vpn__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(VMInterfaceSchema),
      }),
    ),
  postVirtualizationInterfaces: oc
    .route({
      method: 'POST',
      path: '/virtualization/interfaces/',
      tags: ['virtualization'],
      successStatus: 201,
    })
    .input(WritableVMInterfaceSchema)
    .output(VMInterfaceSchema),
  putVirtualizationInterfaces: oc
    .route({ method: 'PUT', path: '/virtualization/interfaces/', tags: ['virtualization'] })
    .input(WritableVMInterfaceSchema)
    .output(VMInterfaceSchema),
  deleteVirtualizationInterfaces: oc.route({
    method: 'DELETE',
    path: '/virtualization/interfaces/',
    tags: ['virtualization'],
    successStatus: 204,
  }),
  patchVirtualizationInterfaces: oc
    .route({ method: 'PATCH', path: '/virtualization/interfaces/', tags: ['virtualization'] })
    .input(WritableVMInterfaceSchema)
    .output(VMInterfaceSchema),
  getVirtualizationInterfacesId: oc
    .route({ method: 'GET', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(VMInterfaceSchema),
  putVirtualizationInterfacesId: oc
    .route({ method: 'PUT', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        bridge: z.int().nullable().exactOptional(),
        count_fhrp_groups: z.int().meta({ readOnly: true }).exactOptional(),
        count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        mac_address: z.string().nullable().exactOptional(),
        mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
        mtu: z.int().min(1).max(65536).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        parent: z.int().nullable().exactOptional(),
        tagged_vlans: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        untagged_vlan: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtual_machine: z.int(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(VMInterfaceSchema),
  deleteVirtualizationInterfacesId: oc
    .route({
      method: 'DELETE',
      path: '/virtualization/interfaces/{id}/',
      tags: ['virtualization'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchVirtualizationInterfacesId: oc
    .route({ method: 'PATCH', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        bridge: z.int().nullable().exactOptional(),
        count_fhrp_groups: z.int().meta({ readOnly: true }).exactOptional(),
        count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        mac_address: z.string().nullable().exactOptional(),
        mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
        mtu: z.int().min(1).max(65536).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        parent: z.int().nullable().exactOptional(),
        tagged_vlans: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        untagged_vlan: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtual_machine: z.int(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(VMInterfaceSchema),
  getVirtualizationVirtualMachines: oc
    .route({ method: 'GET', path: '/virtualization/virtual-machines/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        cluster: z.string().exactOptional(),
        vcpus: z.string().exactOptional(),
        memory: z.string().exactOptional(),
        disk: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        local_context_data: z.string().exactOptional(),
        status: z.string().exactOptional(),
        cluster_group_id: z.string().exactOptional(),
        cluster_group: z.string().exactOptional(),
        cluster_type_id: z.string().exactOptional(),
        cluster_type: z.string().exactOptional(),
        cluster_id: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        name: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        platform_id: z.string().exactOptional(),
        platform: z.string().exactOptional(),
        mac_address: z.string().exactOptional(),
        has_primary_ip: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        cluster__n: z.string().exactOptional(),
        vcpus__n: z.string().exactOptional(),
        vcpus__lte: z.string().exactOptional(),
        vcpus__lt: z.string().exactOptional(),
        vcpus__gte: z.string().exactOptional(),
        vcpus__gt: z.string().exactOptional(),
        memory__n: z.string().exactOptional(),
        memory__lte: z.string().exactOptional(),
        memory__lt: z.string().exactOptional(),
        memory__gte: z.string().exactOptional(),
        memory__gt: z.string().exactOptional(),
        disk__n: z.string().exactOptional(),
        disk__lte: z.string().exactOptional(),
        disk__lt: z.string().exactOptional(),
        disk__gte: z.string().exactOptional(),
        disk__gt: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        cluster_group_id__n: z.string().exactOptional(),
        cluster_group__n: z.string().exactOptional(),
        cluster_type_id__n: z.string().exactOptional(),
        cluster_type__n: z.string().exactOptional(),
        cluster_id__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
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
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        platform_id__n: z.string().exactOptional(),
        platform__n: z.string().exactOptional(),
        mac_address__n: z.string().exactOptional(),
        mac_address__ic: z.string().exactOptional(),
        mac_address__nic: z.string().exactOptional(),
        mac_address__iew: z.string().exactOptional(),
        mac_address__niew: z.string().exactOptional(),
        mac_address__isw: z.string().exactOptional(),
        mac_address__nisw: z.string().exactOptional(),
        mac_address__ie: z.string().exactOptional(),
        mac_address__nie: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(VirtualMachineWithConfigContextSchema),
      }),
    ),
  postVirtualizationVirtualMachines: oc
    .route({
      method: 'POST',
      path: '/virtualization/virtual-machines/',
      tags: ['virtualization'],
      successStatus: 201,
    })
    .input(WritableVirtualMachineWithConfigContextSchema)
    .output(VirtualMachineWithConfigContextSchema),
  putVirtualizationVirtualMachines: oc
    .route({ method: 'PUT', path: '/virtualization/virtual-machines/', tags: ['virtualization'] })
    .input(WritableVirtualMachineWithConfigContextSchema)
    .output(VirtualMachineWithConfigContextSchema),
  deleteVirtualizationVirtualMachines: oc.route({
    method: 'DELETE',
    path: '/virtualization/virtual-machines/',
    tags: ['virtualization'],
    successStatus: 204,
  }),
  patchVirtualizationVirtualMachines: oc
    .route({ method: 'PATCH', path: '/virtualization/virtual-machines/', tags: ['virtualization'] })
    .input(WritableVirtualMachineWithConfigContextSchema)
    .output(VirtualMachineWithConfigContextSchema),
  getVirtualizationVirtualMachinesId: oc
    .route({
      method: 'GET',
      path: '/virtualization/virtual-machines/{id}/',
      tags: ['virtualization'],
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(VirtualMachineWithConfigContextSchema),
  putVirtualizationVirtualMachinesId: oc
    .route({
      method: 'PUT',
      path: '/virtualization/virtual-machines/{id}/',
      tags: ['virtualization'],
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cluster: z.int().nullable().exactOptional(),
        comments: z.string().exactOptional(),
        config_context: z.object({}).meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int().nullable().exactOptional(),
        disk: z.int().min(0).max(2147483647).nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        local_context_data: z.object({}).nullable().exactOptional(),
        memory: z.int().min(0).max(2147483647).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        platform: z.int().nullable().exactOptional(),
        primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
        primary_ip4: z.int().nullable().exactOptional(),
        primary_ip6: z.int().nullable().exactOptional(),
        role: z.int().nullable().exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z
          .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vcpus: z.number().min(0.01).nullable().exactOptional(),
      }),
    )
    .output(VirtualMachineWithConfigContextSchema),
  deleteVirtualizationVirtualMachinesId: oc
    .route({
      method: 'DELETE',
      path: '/virtualization/virtual-machines/{id}/',
      tags: ['virtualization'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchVirtualizationVirtualMachinesId: oc
    .route({
      method: 'PATCH',
      path: '/virtualization/virtual-machines/{id}/',
      tags: ['virtualization'],
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cluster: z.int().nullable().exactOptional(),
        comments: z.string().exactOptional(),
        config_context: z.object({}).meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int().nullable().exactOptional(),
        disk: z.int().min(0).max(2147483647).nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        local_context_data: z.object({}).nullable().exactOptional(),
        memory: z.int().min(0).max(2147483647).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        platform: z.int().nullable().exactOptional(),
        primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
        primary_ip4: z.int().nullable().exactOptional(),
        primary_ip6: z.int().nullable().exactOptional(),
        role: z.int().nullable().exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z
          .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vcpus: z.number().min(0.01).nullable().exactOptional(),
      }),
    )
    .output(VirtualMachineWithConfigContextSchema),
  getWirelessWirelessLanGroups: oc
    .route({ method: 'GET', path: '/wireless/wireless-lan-groups/', tags: ['wireless'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(WirelessLANGroupSchema),
      }),
    ),
  postWirelessWirelessLanGroups: oc
    .route({
      method: 'POST',
      path: '/wireless/wireless-lan-groups/',
      tags: ['wireless'],
      successStatus: 201,
    })
    .input(WritableWirelessLANGroupSchema)
    .output(WirelessLANGroupSchema),
  putWirelessWirelessLanGroups: oc
    .route({ method: 'PUT', path: '/wireless/wireless-lan-groups/', tags: ['wireless'] })
    .input(WritableWirelessLANGroupSchema)
    .output(WirelessLANGroupSchema),
  deleteWirelessWirelessLanGroups: oc.route({
    method: 'DELETE',
    path: '/wireless/wireless-lan-groups/',
    tags: ['wireless'],
    successStatus: 204,
  }),
  patchWirelessWirelessLanGroups: oc
    .route({ method: 'PATCH', path: '/wireless/wireless-lan-groups/', tags: ['wireless'] })
    .input(WritableWirelessLANGroupSchema)
    .output(WirelessLANGroupSchema),
  getWirelessWirelessLanGroupsId: oc
    .route({ method: 'GET', path: '/wireless/wireless-lan-groups/{id}/', tags: ['wireless'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(WirelessLANGroupSchema),
  putWirelessWirelessLanGroupsId: oc
    .route({ method: 'PUT', path: '/wireless/wireless-lan-groups/{id}/', tags: ['wireless'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parent: z.int().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        wirelesslan_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(WirelessLANGroupSchema),
  deleteWirelessWirelessLanGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/wireless/wireless-lan-groups/{id}/',
      tags: ['wireless'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchWirelessWirelessLanGroupsId: oc
    .route({ method: 'PATCH', path: '/wireless/wireless-lan-groups/{id}/', tags: ['wireless'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        parent: z.int().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        wirelesslan_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(WirelessLANGroupSchema),
  getWirelessWirelessLans: oc
    .route({ method: 'GET', path: '/wireless/wireless-lans/', tags: ['wireless'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        auth_psk: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        status: z.string().exactOptional(),
        vlan_id: z.string().exactOptional(),
        auth_type: z.string().exactOptional(),
        auth_cipher: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        ssid__n: z.string().exactOptional(),
        ssid__ic: z.string().exactOptional(),
        ssid__nic: z.string().exactOptional(),
        ssid__iew: z.string().exactOptional(),
        ssid__niew: z.string().exactOptional(),
        ssid__isw: z.string().exactOptional(),
        ssid__nisw: z.string().exactOptional(),
        ssid__ie: z.string().exactOptional(),
        ssid__nie: z.string().exactOptional(),
        ssid__empty: z.string().exactOptional(),
        auth_psk__n: z.string().exactOptional(),
        auth_psk__ic: z.string().exactOptional(),
        auth_psk__nic: z.string().exactOptional(),
        auth_psk__iew: z.string().exactOptional(),
        auth_psk__niew: z.string().exactOptional(),
        auth_psk__isw: z.string().exactOptional(),
        auth_psk__nisw: z.string().exactOptional(),
        auth_psk__ie: z.string().exactOptional(),
        auth_psk__nie: z.string().exactOptional(),
        auth_psk__empty: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        vlan_id__n: z.string().exactOptional(),
        auth_type__n: z.string().exactOptional(),
        auth_cipher__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(WirelessLANSchema),
      }),
    ),
  postWirelessWirelessLans: oc
    .route({
      method: 'POST',
      path: '/wireless/wireless-lans/',
      tags: ['wireless'],
      successStatus: 201,
    })
    .input(WritableWirelessLANSchema)
    .output(WirelessLANSchema),
  putWirelessWirelessLans: oc
    .route({ method: 'PUT', path: '/wireless/wireless-lans/', tags: ['wireless'] })
    .input(WritableWirelessLANSchema)
    .output(WirelessLANSchema),
  deleteWirelessWirelessLans: oc.route({
    method: 'DELETE',
    path: '/wireless/wireless-lans/',
    tags: ['wireless'],
    successStatus: 204,
  }),
  patchWirelessWirelessLans: oc
    .route({ method: 'PATCH', path: '/wireless/wireless-lans/', tags: ['wireless'] })
    .input(WritableWirelessLANSchema)
    .output(WirelessLANSchema),
  getWirelessWirelessLansId: oc
    .route({ method: 'GET', path: '/wireless/wireless-lans/{id}/', tags: ['wireless'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(WirelessLANSchema),
  putWirelessWirelessLansId: oc
    .route({ method: 'PUT', path: '/wireless/wireless-lans/{id}/', tags: ['wireless'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
        auth_psk: z.string().max(64).exactOptional(),
        auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        ssid: z.string().min(1).max(32),
        status: z.enum(['active', 'reserved', 'disabled', 'deprecated']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan: z.int().nullable().exactOptional(),
      }),
    )
    .output(WirelessLANSchema),
  deleteWirelessWirelessLansId: oc
    .route({
      method: 'DELETE',
      path: '/wireless/wireless-lans/{id}/',
      tags: ['wireless'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchWirelessWirelessLansId: oc
    .route({ method: 'PATCH', path: '/wireless/wireless-lans/{id}/', tags: ['wireless'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
        auth_psk: z.string().max(64).exactOptional(),
        auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        ssid: z.string().min(1).max(32),
        status: z.enum(['active', 'reserved', 'disabled', 'deprecated']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan: z.int().nullable().exactOptional(),
      }),
    )
    .output(WirelessLANSchema),
  getWirelessWirelessLinks: oc
    .route({ method: 'GET', path: '/wireless/wireless-links/', tags: ['wireless'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        auth_psk: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        interface_a_id: z.string().exactOptional(),
        interface_b_id: z.string().exactOptional(),
        status: z.string().exactOptional(),
        auth_type: z.string().exactOptional(),
        auth_cipher: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        ssid__n: z.string().exactOptional(),
        ssid__ic: z.string().exactOptional(),
        ssid__nic: z.string().exactOptional(),
        ssid__iew: z.string().exactOptional(),
        ssid__niew: z.string().exactOptional(),
        ssid__isw: z.string().exactOptional(),
        ssid__nisw: z.string().exactOptional(),
        ssid__ie: z.string().exactOptional(),
        ssid__nie: z.string().exactOptional(),
        ssid__empty: z.string().exactOptional(),
        auth_psk__n: z.string().exactOptional(),
        auth_psk__ic: z.string().exactOptional(),
        auth_psk__nic: z.string().exactOptional(),
        auth_psk__iew: z.string().exactOptional(),
        auth_psk__niew: z.string().exactOptional(),
        auth_psk__isw: z.string().exactOptional(),
        auth_psk__nisw: z.string().exactOptional(),
        auth_psk__ie: z.string().exactOptional(),
        auth_psk__nie: z.string().exactOptional(),
        auth_psk__empty: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        interface_a_id__n: z.string().exactOptional(),
        interface_a_id__lte: z.string().exactOptional(),
        interface_a_id__lt: z.string().exactOptional(),
        interface_a_id__gte: z.string().exactOptional(),
        interface_a_id__gt: z.string().exactOptional(),
        interface_b_id__n: z.string().exactOptional(),
        interface_b_id__lte: z.string().exactOptional(),
        interface_b_id__lt: z.string().exactOptional(),
        interface_b_id__gte: z.string().exactOptional(),
        interface_b_id__gt: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        auth_type__n: z.string().exactOptional(),
        auth_cipher__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        results: z.array(WirelessLinkSchema),
      }),
    ),
  postWirelessWirelessLinks: oc
    .route({
      method: 'POST',
      path: '/wireless/wireless-links/',
      tags: ['wireless'],
      successStatus: 201,
    })
    .input(WritableWirelessLinkSchema)
    .output(WirelessLinkSchema),
  putWirelessWirelessLinks: oc
    .route({ method: 'PUT', path: '/wireless/wireless-links/', tags: ['wireless'] })
    .input(WritableWirelessLinkSchema)
    .output(WirelessLinkSchema),
  deleteWirelessWirelessLinks: oc.route({
    method: 'DELETE',
    path: '/wireless/wireless-links/',
    tags: ['wireless'],
    successStatus: 204,
  }),
  patchWirelessWirelessLinks: oc
    .route({ method: 'PATCH', path: '/wireless/wireless-links/', tags: ['wireless'] })
    .input(WritableWirelessLinkSchema)
    .output(WirelessLinkSchema),
  getWirelessWirelessLinksId: oc
    .route({ method: 'GET', path: '/wireless/wireless-links/{id}/', tags: ['wireless'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(WirelessLinkSchema),
  putWirelessWirelessLinksId: oc
    .route({ method: 'PUT', path: '/wireless/wireless-links/{id}/', tags: ['wireless'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
        auth_psk: z.string().max(64).exactOptional(),
        auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        interface_a: z.int(),
        interface_b: z.int(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        ssid: z.string().max(32).exactOptional(),
        status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(WirelessLinkSchema),
  deleteWirelessWirelessLinksId: oc
    .route({
      method: 'DELETE',
      path: '/wireless/wireless-links/{id}/',
      tags: ['wireless'],
      successStatus: 204,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchWirelessWirelessLinksId: oc
    .route({ method: 'PATCH', path: '/wireless/wireless-links/{id}/', tags: ['wireless'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
        auth_psk: z.string().max(64).exactOptional(),
        auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        interface_a: z.int(),
        interface_b: z.int(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        ssid: z.string().max(32).exactOptional(),
        status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(WirelessLinkSchema),
}
