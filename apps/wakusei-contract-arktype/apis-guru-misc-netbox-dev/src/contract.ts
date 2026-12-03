import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'id?': type('string'),
        'term_side?': type('string'),
        'port_speed?': type('string'),
        'upstream_speed?': type('string'),
        'xconnect_id?': type('string'),
        'description?': type('string'),
        'cable_end?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'cabled?': type('string'),
        'occupied?': type('string'),
        'circuit_id?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'provider_network_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'term_side__n?': type('string'),
        'port_speed__n?': type('string'),
        'port_speed__lte?': type('string'),
        'port_speed__lt?': type('string'),
        'port_speed__gte?': type('string'),
        'port_speed__gt?': type('string'),
        'upstream_speed__n?': type('string'),
        'upstream_speed__lte?': type('string'),
        'upstream_speed__lt?': type('string'),
        'upstream_speed__gte?': type('string'),
        'upstream_speed__gt?': type('string'),
        'xconnect_id__n?': type('string'),
        'xconnect_id__ic?': type('string'),
        'xconnect_id__nic?': type('string'),
        'xconnect_id__iew?': type('string'),
        'xconnect_id__niew?': type('string'),
        'xconnect_id__isw?': type('string'),
        'xconnect_id__nisw?': type('string'),
        'xconnect_id__ie?': type('string'),
        'xconnect_id__nie?': type('string'),
        'xconnect_id__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'cable_end__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'circuit_id__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'provider_network_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(CircuitTerminationSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CircuitTerminationSchema),
  putCircuitsCircuitTerminationsId: oc
    .route({ method: 'PUT', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        circuit: type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'port_speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        'pp_info?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'provider_network?': type('number.integer | null'),
        'site?': type('number.integer | null'),
        'tags?': type(NestedTagSchema).array(),
        term_side: type("'A' | 'Z'"),
        'upstream_speed?': type(
          'number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Upstream speed, if different from port speed'),
        'url?': type('string.url'),
        'xconnect_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchCircuitsCircuitTerminationsId: oc
    .route({ method: 'PATCH', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        circuit: type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'port_speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        'pp_info?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'provider_network?': type('number.integer | null'),
        'site?': type('number.integer | null'),
        'tags?': type(NestedTagSchema).array(),
        term_side: type("'A' | 'Z'"),
        'upstream_speed?': type(
          'number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Upstream speed, if different from port speed'),
        'url?': type('string.url'),
        'xconnect_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CircuitTerminationSchema),
  getCircuitsCircuitTypes: oc
    .route({ method: 'GET', path: '/circuits/circuit-types/', tags: ['circuits'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(CircuitTypeSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CircuitTypeSchema),
  putCircuitsCircuitTypesId: oc
    .route({ method: 'PUT', path: '/circuits/circuit-types/{id}/', tags: ['circuits'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'circuit_count?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchCircuitsCircuitTypesId: oc
    .route({ method: 'PATCH', path: '/circuits/circuit-types/{id}/', tags: ['circuits'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'circuit_count?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(CircuitTypeSchema),
  getCircuitsCircuits: oc
    .route({ method: 'GET', path: '/circuits/circuits/', tags: ['circuits'] })
    .input(
      type({
        'id?': type('string'),
        'cid?': type('string'),
        'description?': type('string'),
        'install_date?': type('string'),
        'termination_date?': type('string'),
        'commit_rate?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'provider_id?': type('string'),
        'provider?': type('string'),
        'provider_network_id?': type('string'),
        'type_id?': type('string'),
        'type?': type('string'),
        'status?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'cid__n?': type('string'),
        'cid__ic?': type('string'),
        'cid__nic?': type('string'),
        'cid__iew?': type('string'),
        'cid__niew?': type('string'),
        'cid__isw?': type('string'),
        'cid__nisw?': type('string'),
        'cid__ie?': type('string'),
        'cid__nie?': type('string'),
        'cid__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'install_date__n?': type('string'),
        'install_date__lte?': type('string'),
        'install_date__lt?': type('string'),
        'install_date__gte?': type('string'),
        'install_date__gt?': type('string'),
        'termination_date__n?': type('string'),
        'termination_date__lte?': type('string'),
        'termination_date__lt?': type('string'),
        'termination_date__gte?': type('string'),
        'termination_date__gt?': type('string'),
        'commit_rate__n?': type('string'),
        'commit_rate__lte?': type('string'),
        'commit_rate__lt?': type('string'),
        'commit_rate__gte?': type('string'),
        'commit_rate__gt?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'provider_id__n?': type('string'),
        'provider__n?': type('string'),
        'provider_network_id__n?': type('string'),
        'type_id__n?': type('string'),
        'type__n?': type('string'),
        'status__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(CircuitSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CircuitSchema),
  putCircuitsCircuitsId: oc
    .route({ method: 'PUT', path: '/circuits/circuits/{id}/', tags: ['circuits'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cid: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'comments?': type('string'),
        'commit_rate?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'install_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        provider: type('number.integer'),
        'status?': type(
          "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
        ),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'termination_a?': type('number.integer | null'),
        'termination_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'termination_z?': type('number.integer | null'),
        type: type('number.integer'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchCircuitsCircuitsId: oc
    .route({ method: 'PATCH', path: '/circuits/circuits/{id}/', tags: ['circuits'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cid: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'comments?': type('string'),
        'commit_rate?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'install_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        provider: type('number.integer'),
        'status?': type(
          "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
        ),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'termination_a?': type('number.integer | null'),
        'termination_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'termination_z?': type('number.integer | null'),
        type: type('number.integer'),
        'url?': type('string.url'),
      }),
    )
    .output(CircuitSchema),
  getCircuitsProviderNetworks: oc
    .route({ method: 'GET', path: '/circuits/provider-networks/', tags: ['circuits'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'service_id?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'provider_id?': type('string'),
        'provider?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'service_id__n?': type('string'),
        'service_id__ic?': type('string'),
        'service_id__nic?': type('string'),
        'service_id__iew?': type('string'),
        'service_id__niew?': type('string'),
        'service_id__isw?': type('string'),
        'service_id__nisw?': type('string'),
        'service_id__ie?': type('string'),
        'service_id__nie?': type('string'),
        'service_id__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'provider_id__n?': type('string'),
        'provider__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ProviderNetworkSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ProviderNetworkSchema),
  putCircuitsProviderNetworksId: oc
    .route({ method: 'PUT', path: '/circuits/provider-networks/{id}/', tags: ['circuits'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        provider: type('number.integer'),
        'service_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchCircuitsProviderNetworksId: oc
    .route({ method: 'PATCH', path: '/circuits/provider-networks/{id}/', tags: ['circuits'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        provider: type('number.integer'),
        'service_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(ProviderNetworkSchema),
  getCircuitsProviders: oc
    .route({ method: 'GET', path: '/circuits/providers/', tags: ['circuits'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'account?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'asn_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'account__n?': type('string'),
        'account__ic?': type('string'),
        'account__nic?': type('string'),
        'account__iew?': type('string'),
        'account__niew?': type('string'),
        'account__isw?': type('string'),
        'account__nisw?': type('string'),
        'account__ie?': type('string'),
        'account__nie?': type('string'),
        'account__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'asn_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ProviderSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ProviderSchema),
  putCircuitsProvidersId: oc
    .route({ method: 'PUT', path: '/circuits/providers/{id}/', tags: ['circuits'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'account?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'asns?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'circuit_count?': type('number.integer'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchCircuitsProvidersId: oc
    .route({ method: 'PATCH', path: '/circuits/providers/{id}/', tags: ['circuits'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'account?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'asns?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'circuit_count?': type('number.integer'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(ProviderSchema),
  getDcimCableTerminations: oc
    .route({ method: 'GET', path: '/dcim/cable-terminations/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'cable?': type('string'),
        'cable_end?': type('string'),
        'termination_type?': type('string'),
        'termination_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'cable__n?': type('string'),
        'cable_end__n?': type('string'),
        'termination_type__n?': type('string'),
        'termination_id__n?': type('string'),
        'termination_id__lte?': type('string'),
        'termination_id__lt?': type('string'),
        'termination_id__gte?': type('string'),
        'termination_id__gt?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(CableTerminationSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CableTerminationSchema),
  putDcimCableTerminationsId: oc
    .route({ method: 'PUT', path: '/dcim/cable-terminations/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cable: type('number.integer'),
        cable_end: type("'A' | 'B'"),
        'display?': type('string'),
        'termination?': type({}),
        termination_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
        termination_type: type('string'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimCableTerminationsId: oc
    .route({ method: 'PATCH', path: '/dcim/cable-terminations/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cable: type('number.integer'),
        cable_end: type("'A' | 'B'"),
        'display?': type('string'),
        'termination?': type({}),
        termination_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
        termination_type: type('string'),
        'url?': type('string.url'),
      }),
    )
    .output(CableTerminationSchema),
  getDcimCables: oc
    .route({ method: 'GET', path: '/dcim/cables/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'label?': type('string'),
        'length?': type('string'),
        'length_unit?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'termination_a_type?': type('string'),
        'termination_a_id?': type('string'),
        'termination_b_type?': type('string'),
        'termination_b_id?': type('string'),
        'type?': type('string'),
        'status?': type('string'),
        'color?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'rack_id?': type('string'),
        'rack?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'label__n?': type('string'),
        'label__ic?': type('string'),
        'label__nic?': type('string'),
        'label__iew?': type('string'),
        'label__niew?': type('string'),
        'label__isw?': type('string'),
        'label__nisw?': type('string'),
        'label__ie?': type('string'),
        'label__nie?': type('string'),
        'label__empty?': type('string'),
        'length__n?': type('string'),
        'length__lte?': type('string'),
        'length__lt?': type('string'),
        'length__gte?': type('string'),
        'length__gt?': type('string'),
        'length_unit__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'termination_a_type__n?': type('string'),
        'termination_a_id__n?': type('string'),
        'termination_a_id__lte?': type('string'),
        'termination_a_id__lt?': type('string'),
        'termination_a_id__gte?': type('string'),
        'termination_a_id__gt?': type('string'),
        'termination_b_type__n?': type('string'),
        'termination_b_id__n?': type('string'),
        'termination_b_id__lte?': type('string'),
        'termination_b_id__lt?': type('string'),
        'termination_b_id__gte?': type('string'),
        'termination_b_id__gt?': type('string'),
        'type__n?': type('string'),
        'status__n?': type('string'),
        'color__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(CableSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CableSchema),
  putDcimCablesId: oc
    .route({ method: 'PUT', path: '/dcim/cables/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'a_terminations?': type(GenericObjectSchema).array(),
        'b_terminations?': type(GenericObjectSchema).array(),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'label?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'length?': type('number | null'),
        'length_unit?': type("'km' | 'm' | 'cm' | 'mi' | 'ft' | 'in'"),
        'status?': type("'connected' | 'planned' | 'decommissioning'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'type?': type.enumerated(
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
        ),
        'url?': type('string.url'),
      }),
    )
    .output(CableSchema),
  deleteDcimCablesId: oc
    .route({ method: 'DELETE', path: '/dcim/cables/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimCablesId: oc
    .route({ method: 'PATCH', path: '/dcim/cables/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'a_terminations?': type(GenericObjectSchema).array(),
        'b_terminations?': type(GenericObjectSchema).array(),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'label?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'length?': type('number | null'),
        'length_unit?': type("'km' | 'm' | 'cm' | 'mi' | 'ft' | 'in'"),
        'status?': type("'connected' | 'planned' | 'decommissioning'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'type?': type.enumerated(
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
        ),
        'url?': type('string.url'),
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
    .input(type({ peer_device: type('string'), peer_interface: type('string') }))
    .output(DeviceSchema),
  getDcimConsolePortTemplates: oc
    .route({ method: 'GET', path: '/dcim/console-port-templates/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'devicetype_id?': type('string'),
        'moduletype_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'type__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'devicetype_id__n?': type('string'),
        'moduletype_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ConsolePortTemplateSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ConsolePortTemplateSchema),
  putDcimConsolePortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
        ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimConsolePortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
        ),
        'url?': type('string.url'),
      }),
    )
    .output(ConsolePortTemplateSchema),
  getDcimConsolePorts: oc
    .route({ method: 'GET', path: '/dcim/console-ports/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'label?': type('string'),
        'description?': type('string'),
        'cable_end?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'rack_id?': type('string'),
        'rack?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'virtual_chassis_id?': type('string'),
        'virtual_chassis?': type('string'),
        'module_id?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'tag?': type('string'),
        'cabled?': type('string'),
        'occupied?': type('string'),
        'connected?': type('string'),
        'type?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'label__n?': type('string'),
        'label__ic?': type('string'),
        'label__nic?': type('string'),
        'label__iew?': type('string'),
        'label__niew?': type('string'),
        'label__isw?': type('string'),
        'label__nisw?': type('string'),
        'label__ie?': type('string'),
        'label__nie?': type('string'),
        'label__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'cable_end__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'location__n?': type('string'),
        'rack_id__n?': type('string'),
        'rack__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'virtual_chassis_id__n?': type('string'),
        'virtual_chassis__n?': type('string'),
        'module_id__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'type__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ConsolePortSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ConsolePortSchema),
  putDcimConsolePortsId: oc
    .route({ method: 'PUT', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'connected_endpoints?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
        'connected_endpoints_reachable?': type('boolean'),
        'connected_endpoints_type?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'module?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'speed?': type(
          '1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | null',
        ).describe('Port speed in bits per second'),
        'tags?': type(NestedTagSchema).array(),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
        ).describe('Physical port type'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimConsolePortsId: oc
    .route({ method: 'PATCH', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'connected_endpoints?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
        'connected_endpoints_reachable?': type('boolean'),
        'connected_endpoints_type?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'module?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'speed?': type(
          '1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | null',
        ).describe('Port speed in bits per second'),
        'tags?': type(NestedTagSchema).array(),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
        ).describe('Physical port type'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ConsolePortSchema),
  getDcimConsoleServerPortTemplates: oc
    .route({ method: 'GET', path: '/dcim/console-server-port-templates/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'devicetype_id?': type('string'),
        'moduletype_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'type__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'devicetype_id__n?': type('string'),
        'moduletype_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ConsoleServerPortTemplateSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ConsoleServerPortTemplateSchema),
  putDcimConsoleServerPortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
        ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimConsoleServerPortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
        ),
        'url?': type('string.url'),
      }),
    )
    .output(ConsoleServerPortTemplateSchema),
  getDcimConsoleServerPorts: oc
    .route({ method: 'GET', path: '/dcim/console-server-ports/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'label?': type('string'),
        'description?': type('string'),
        'cable_end?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'rack_id?': type('string'),
        'rack?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'virtual_chassis_id?': type('string'),
        'virtual_chassis?': type('string'),
        'module_id?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'tag?': type('string'),
        'cabled?': type('string'),
        'occupied?': type('string'),
        'connected?': type('string'),
        'type?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'label__n?': type('string'),
        'label__ic?': type('string'),
        'label__nic?': type('string'),
        'label__iew?': type('string'),
        'label__niew?': type('string'),
        'label__isw?': type('string'),
        'label__nisw?': type('string'),
        'label__ie?': type('string'),
        'label__nie?': type('string'),
        'label__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'cable_end__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'location__n?': type('string'),
        'rack_id__n?': type('string'),
        'rack__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'virtual_chassis_id__n?': type('string'),
        'virtual_chassis__n?': type('string'),
        'module_id__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'type__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ConsoleServerPortSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ConsoleServerPortSchema),
  putDcimConsoleServerPortsId: oc
    .route({ method: 'PUT', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'connected_endpoints?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
        'connected_endpoints_reachable?': type('boolean'),
        'connected_endpoints_type?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'module?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'speed?': type(
          '1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | null',
        ).describe('Port speed in bits per second'),
        'tags?': type(NestedTagSchema).array(),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
        ).describe('Physical port type'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimConsoleServerPortsId: oc
    .route({ method: 'PATCH', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'connected_endpoints?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
        'connected_endpoints_reachable?': type('boolean'),
        'connected_endpoints_type?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'module?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'speed?': type(
          '1200 | 2400 | 4800 | 9600 | 19200 | 38400 | 57600 | 115200 | null',
        ).describe('Port speed in bits per second'),
        'tags?': type(NestedTagSchema).array(),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'mini-din-8' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'usb-micro-ab' | 'other'",
        ).describe('Physical port type'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ConsoleServerPortSchema),
  getDcimDeviceBayTemplates: oc
    .route({ method: 'GET', path: '/dcim/device-bay-templates/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'devicetype_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'devicetype_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(DeviceBayTemplateSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DeviceBayTemplateSchema),
  putDcimDeviceBayTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device_type: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimDeviceBayTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device_type: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'url?': type('string.url'),
      }),
    )
    .output(DeviceBayTemplateSchema),
  getDcimDeviceBays: oc
    .route({ method: 'GET', path: '/dcim/device-bays/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'label?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'rack_id?': type('string'),
        'rack?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'virtual_chassis_id?': type('string'),
        'virtual_chassis?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'tag?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'label__n?': type('string'),
        'label__ic?': type('string'),
        'label__nic?': type('string'),
        'label__iew?': type('string'),
        'label__niew?': type('string'),
        'label__isw?': type('string'),
        'label__nisw?': type('string'),
        'label__ie?': type('string'),
        'label__nie?': type('string'),
        'label__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'location__n?': type('string'),
        'rack_id__n?': type('string'),
        'rack__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'virtual_chassis_id__n?': type('string'),
        'virtual_chassis__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(DeviceBaySchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DeviceBaySchema),
  putDcimDeviceBaysId: oc
    .route({ method: 'PUT', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'installed_device?': type('number.integer | null'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimDeviceBaysId: oc
    .route({ method: 'PATCH', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'installed_device?': type('number.integer | null'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(DeviceBaySchema),
  getDcimDeviceRoles: oc
    .route({ method: 'GET', path: '/dcim/device-roles/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'color?': type('string'),
        'vm_role?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'color__n?': type('string'),
        'color__ic?': type('string'),
        'color__nic?': type('string'),
        'color__iew?': type('string'),
        'color__niew?': type('string'),
        'color__isw?': type('string'),
        'color__nisw?': type('string'),
        'color__ie?': type('string'),
        'color__nie?': type('string'),
        'color__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(DeviceRoleSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DeviceRoleSchema),
  putDcimDeviceRolesId: oc
    .route({ method: 'PUT', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'virtualmachine_count?': type('number.integer'),
        'vm_role?': type('boolean').describe('Virtual machines may be assigned to this role'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimDeviceRolesId: oc
    .route({ method: 'PATCH', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'virtualmachine_count?': type('number.integer'),
        'vm_role?': type('boolean').describe('Virtual machines may be assigned to this role'),
      }),
    )
    .output(DeviceRoleSchema),
  getDcimDeviceTypes: oc
    .route({ method: 'GET', path: '/dcim/device-types/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'model?': type('string'),
        'slug?': type('string'),
        'part_number?': type('string'),
        'u_height?': type('string'),
        'is_full_depth?': type('string'),
        'subdevice_role?': type('string'),
        'airflow?': type('string'),
        'weight?': type('string'),
        'weight_unit?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'manufacturer_id?': type('string'),
        'manufacturer?': type('string'),
        'has_front_image?': type('string'),
        'has_rear_image?': type('string'),
        'console_ports?': type('string'),
        'console_server_ports?': type('string'),
        'power_ports?': type('string'),
        'power_outlets?': type('string'),
        'interfaces?': type('string'),
        'pass_through_ports?': type('string'),
        'module_bays?': type('string'),
        'device_bays?': type('string'),
        'inventory_items?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'model__n?': type('string'),
        'model__ic?': type('string'),
        'model__nic?': type('string'),
        'model__iew?': type('string'),
        'model__niew?': type('string'),
        'model__isw?': type('string'),
        'model__nisw?': type('string'),
        'model__ie?': type('string'),
        'model__nie?': type('string'),
        'model__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'part_number__n?': type('string'),
        'part_number__ic?': type('string'),
        'part_number__nic?': type('string'),
        'part_number__iew?': type('string'),
        'part_number__niew?': type('string'),
        'part_number__isw?': type('string'),
        'part_number__nisw?': type('string'),
        'part_number__ie?': type('string'),
        'part_number__nie?': type('string'),
        'part_number__empty?': type('string'),
        'u_height__n?': type('string'),
        'u_height__lte?': type('string'),
        'u_height__lt?': type('string'),
        'u_height__gte?': type('string'),
        'u_height__gt?': type('string'),
        'subdevice_role__n?': type('string'),
        'airflow__n?': type('string'),
        'weight__n?': type('string'),
        'weight__lte?': type('string'),
        'weight__lt?': type('string'),
        'weight__gte?': type('string'),
        'weight__gt?': type('string'),
        'weight_unit__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'manufacturer_id__n?': type('string'),
        'manufacturer__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(DeviceTypeSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DeviceTypeSchema),
  putDcimDeviceTypesId: oc
    .route({ method: 'PUT', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'airflow?': type(
          "'front-to-rear' | 'rear-to-front' | 'left-to-right' | 'right-to-left' | 'side-to-rear' | 'passive' | 'mixed'",
        ),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'front_image?': type('string.url'),
        'is_full_depth?': type('boolean').describe(
          'Device consumes both front and rear rack faces',
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        manufacturer: type('number.integer'),
        model: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'part_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Discrete part number (optional)'),
        'rear_image?': type('string.url'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'subdevice_role?': type("'parent' | 'child'").describe(
          'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
        ),
        'tags?': type(NestedTagSchema).array(),
        'u_height?': type('number >= 0'),
        'url?': type('string.url'),
        'weight?': type('number | null'),
        'weight_unit?': type("'kg' | 'g' | 'lb' | 'oz'"),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimDeviceTypesId: oc
    .route({ method: 'PATCH', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'airflow?': type(
          "'front-to-rear' | 'rear-to-front' | 'left-to-right' | 'right-to-left' | 'side-to-rear' | 'passive' | 'mixed'",
        ),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'front_image?': type('string.url'),
        'is_full_depth?': type('boolean').describe(
          'Device consumes both front and rear rack faces',
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        manufacturer: type('number.integer'),
        model: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'part_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Discrete part number (optional)'),
        'rear_image?': type('string.url'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'subdevice_role?': type("'parent' | 'child'").describe(
          'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
        ),
        'tags?': type(NestedTagSchema).array(),
        'u_height?': type('number >= 0'),
        'url?': type('string.url'),
        'weight?': type('number | null'),
        'weight_unit?': type("'kg' | 'g' | 'lb' | 'oz'"),
      }),
    )
    .output(DeviceTypeSchema),
  getDcimDevices: oc
    .route({ method: 'GET', path: '/dcim/devices/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'asset_tag?': type('string'),
        'face?': type('string'),
        'position?': type('string'),
        'airflow?': type('string'),
        'vc_position?': type('string'),
        'vc_priority?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'local_context_data?': type('string'),
        'manufacturer_id?': type('string'),
        'manufacturer?': type('string'),
        'device_type?': type('string'),
        'device_type_id?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'parent_device_id?': type('string'),
        'platform_id?': type('string'),
        'platform?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'rack_id?': type('string'),
        'cluster_id?': type('string'),
        'model?': type('string'),
        'name?': type('string'),
        'status?': type('string'),
        'is_full_depth?': type('string'),
        'mac_address?': type('string'),
        'serial?': type('string'),
        'has_primary_ip?': type('string'),
        'virtual_chassis_id?': type('string'),
        'virtual_chassis_member?': type('string'),
        'console_ports?': type('string'),
        'console_server_ports?': type('string'),
        'power_ports?': type('string'),
        'power_outlets?': type('string'),
        'interfaces?': type('string'),
        'pass_through_ports?': type('string'),
        'module_bays?': type('string'),
        'device_bays?': type('string'),
        'primary_ip4_id?': type('string'),
        'primary_ip6_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'asset_tag__n?': type('string'),
        'asset_tag__ic?': type('string'),
        'asset_tag__nic?': type('string'),
        'asset_tag__iew?': type('string'),
        'asset_tag__niew?': type('string'),
        'asset_tag__isw?': type('string'),
        'asset_tag__nisw?': type('string'),
        'asset_tag__ie?': type('string'),
        'asset_tag__nie?': type('string'),
        'asset_tag__empty?': type('string'),
        'face__n?': type('string'),
        'position__n?': type('string'),
        'position__lte?': type('string'),
        'position__lt?': type('string'),
        'position__gte?': type('string'),
        'position__gt?': type('string'),
        'airflow__n?': type('string'),
        'vc_position__n?': type('string'),
        'vc_position__lte?': type('string'),
        'vc_position__lt?': type('string'),
        'vc_position__gte?': type('string'),
        'vc_position__gt?': type('string'),
        'vc_priority__n?': type('string'),
        'vc_priority__lte?': type('string'),
        'vc_priority__lt?': type('string'),
        'vc_priority__gte?': type('string'),
        'vc_priority__gt?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'manufacturer_id__n?': type('string'),
        'manufacturer__n?': type('string'),
        'device_type__n?': type('string'),
        'device_type_id__n?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'parent_device_id__n?': type('string'),
        'platform_id__n?': type('string'),
        'platform__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'rack_id__n?': type('string'),
        'cluster_id__n?': type('string'),
        'model__n?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'status__n?': type('string'),
        'mac_address__n?': type('string'),
        'mac_address__ic?': type('string'),
        'mac_address__nic?': type('string'),
        'mac_address__iew?': type('string'),
        'mac_address__niew?': type('string'),
        'mac_address__isw?': type('string'),
        'mac_address__nisw?': type('string'),
        'mac_address__ie?': type('string'),
        'mac_address__nie?': type('string'),
        'serial__n?': type('string'),
        'serial__ic?': type('string'),
        'serial__nic?': type('string'),
        'serial__iew?': type('string'),
        'serial__niew?': type('string'),
        'serial__isw?': type('string'),
        'serial__nisw?': type('string'),
        'serial__ie?': type('string'),
        'serial__nie?': type('string'),
        'serial__empty?': type('string'),
        'virtual_chassis_id__n?': type('string'),
        'primary_ip4_id__n?': type('string'),
        'primary_ip6_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(DeviceWithConfigContextSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DeviceWithConfigContextSchema),
  putDcimDevicesId: oc
    .route({ method: 'PUT', path: '/dcim/devices/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'airflow?': type(
          "'front-to-rear' | 'rear-to-front' | 'left-to-right' | 'right-to-left' | 'side-to-rear' | 'passive' | 'mixed'",
        ),
        'asset_tag?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('A unique tag used to identify this device'),
        'cluster?': type('number.integer | null'),
        'comments?': type('string'),
        'config_context?': type({}),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device_role: type('number.integer'),
        device_type: type('number.integer'),
        'display?': type('string'),
        'face?': type("'front' | 'rear'"),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'local_context_data?': type(type({})).or('null'),
        'location?': type('number.integer | null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
          ),
        ).or('null'),
        'parent_device?': NestedDeviceSchema,
        'platform?': type('number.integer | null'),
        'position?': type('number >= 0.5 | null'),
        'primary_ip?': type('string'),
        'primary_ip4?': type('number.integer | null'),
        'primary_ip6?': type('number.integer | null'),
        'rack?': type('number.integer | null'),
        'serial?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        site: type('number.integer'),
        'status?': type(
          "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'inventory' | 'decommissioning'",
        ),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        'vc_position?': type('number.integer >= 0 & number.integer <= 255 | null'),
        'vc_priority?': type('number.integer >= 0 & number.integer <= 255 | null'),
        'virtual_chassis?': type('number.integer | null'),
      }),
    )
    .output(DeviceWithConfigContextSchema),
  deleteDcimDevicesId: oc
    .route({ method: 'DELETE', path: '/dcim/devices/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimDevicesId: oc
    .route({ method: 'PATCH', path: '/dcim/devices/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'airflow?': type(
          "'front-to-rear' | 'rear-to-front' | 'left-to-right' | 'right-to-left' | 'side-to-rear' | 'passive' | 'mixed'",
        ),
        'asset_tag?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('A unique tag used to identify this device'),
        'cluster?': type('number.integer | null'),
        'comments?': type('string'),
        'config_context?': type({}),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device_role: type('number.integer'),
        device_type: type('number.integer'),
        'display?': type('string'),
        'face?': type("'front' | 'rear'"),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'local_context_data?': type(type({})).or('null'),
        'location?': type('number.integer | null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
          ),
        ).or('null'),
        'parent_device?': NestedDeviceSchema,
        'platform?': type('number.integer | null'),
        'position?': type('number >= 0.5 | null'),
        'primary_ip?': type('string'),
        'primary_ip4?': type('number.integer | null'),
        'primary_ip6?': type('number.integer | null'),
        'rack?': type('number.integer | null'),
        'serial?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        site: type('number.integer'),
        'status?': type(
          "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'inventory' | 'decommissioning'",
        ),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        'vc_position?': type('number.integer >= 0 & number.integer <= 255 | null'),
        'vc_priority?': type('number.integer >= 0 & number.integer <= 255 | null'),
        'virtual_chassis?': type('number.integer | null'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        method: type('string'),
      }),
    )
    .output(DeviceNAPALMSchema),
  getDcimFrontPortTemplates: oc
    .route({ method: 'GET', path: '/dcim/front-port-templates/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'color?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'devicetype_id?': type('string'),
        'moduletype_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'type__n?': type('string'),
        'color__n?': type('string'),
        'color__ic?': type('string'),
        'color__nic?': type('string'),
        'color__iew?': type('string'),
        'color__niew?': type('string'),
        'color__isw?': type('string'),
        'color__nisw?': type('string'),
        'color__ie?': type('string'),
        'color__nie?': type('string'),
        'color__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'devicetype_id__n?': type('string'),
        'moduletype_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(FrontPortTemplateSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(FrontPortTemplateSchema),
  putDcimFrontPortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        rear_port: type('number.integer'),
        'rear_port_position?': type('number.integer >= 1 & number.integer <= 1024'),
        type: type.enumerated(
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
        ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimFrontPortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        rear_port: type('number.integer'),
        'rear_port_position?': type('number.integer >= 1 & number.integer <= 1024'),
        type: type.enumerated(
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
        ),
        'url?': type('string.url'),
      }),
    )
    .output(FrontPortTemplateSchema),
  getDcimFrontPorts: oc
    .route({ method: 'GET', path: '/dcim/front-ports/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'label?': type('string'),
        'type?': type('string'),
        'color?': type('string'),
        'description?': type('string'),
        'cable_end?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'rack_id?': type('string'),
        'rack?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'virtual_chassis_id?': type('string'),
        'virtual_chassis?': type('string'),
        'module_id?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'tag?': type('string'),
        'cabled?': type('string'),
        'occupied?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'label__n?': type('string'),
        'label__ic?': type('string'),
        'label__nic?': type('string'),
        'label__iew?': type('string'),
        'label__niew?': type('string'),
        'label__isw?': type('string'),
        'label__nisw?': type('string'),
        'label__ie?': type('string'),
        'label__nie?': type('string'),
        'label__empty?': type('string'),
        'type__n?': type('string'),
        'color__n?': type('string'),
        'color__ic?': type('string'),
        'color__nic?': type('string'),
        'color__iew?': type('string'),
        'color__niew?': type('string'),
        'color__isw?': type('string'),
        'color__nisw?': type('string'),
        'color__ie?': type('string'),
        'color__nie?': type('string'),
        'color__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'cable_end__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'location__n?': type('string'),
        'rack_id__n?': type('string'),
        'rack__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'virtual_chassis_id__n?': type('string'),
        'virtual_chassis__n?': type('string'),
        'module_id__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(FrontPortSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(FrontPortSchema),
  putDcimFrontPortsId: oc
    .route({ method: 'PUT', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'module?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        rear_port: type('number.integer'),
        'rear_port_position?': type('number.integer >= 1 & number.integer <= 1024'),
        'tags?': type(NestedTagSchema).array(),
        type: type.enumerated(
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
        ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimFrontPortsId: oc
    .route({ method: 'PATCH', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'module?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        rear_port: type('number.integer'),
        'rear_port_position?': type('number.integer >= 1 & number.integer <= 1024'),
        'tags?': type(NestedTagSchema).array(),
        type: type.enumerated(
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
        ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(FrontPortSchema),
  getDcimInterfaceTemplates: oc
    .route({ method: 'GET', path: '/dcim/interface-templates/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'mgmt_only?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'devicetype_id?': type('string'),
        'moduletype_id?': type('string'),
        'poe_mode?': type('string'),
        'poe_type?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'type__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'devicetype_id__n?': type('string'),
        'moduletype_id__n?': type('string'),
        'poe_mode__n?': type('string'),
        'poe_type__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(InterfaceTemplateSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InterfaceTemplateSchema),
  putDcimInterfaceTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'mgmt_only?': type('boolean'),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'poe_mode?': type("'pd' | 'pse'"),
        'poe_type?': type(
          "'type1-ieee802.3af' | 'type2-ieee802.3at' | 'type2-ieee802.3az' | 'type3-ieee802.3bt' | 'type4-ieee802.3bt' | 'passive-24v-2pair' | 'passive-24v-4pair' | 'passive-48v-2pair' | 'passive-48v-4pair'",
        ),
        type: type.enumerated(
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
        ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimInterfaceTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'mgmt_only?': type('boolean'),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'poe_mode?': type("'pd' | 'pse'"),
        'poe_type?': type(
          "'type1-ieee802.3af' | 'type2-ieee802.3at' | 'type2-ieee802.3az' | 'type3-ieee802.3bt' | 'type4-ieee802.3bt' | 'passive-24v-2pair' | 'passive-24v-4pair' | 'passive-48v-2pair' | 'passive-48v-4pair'",
        ),
        type: type.enumerated(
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
        ),
        'url?': type('string.url'),
      }),
    )
    .output(InterfaceTemplateSchema),
  getDcimInterfaces: oc
    .route({ method: 'GET', path: '/dcim/interfaces/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'label?': type('string'),
        'type?': type('string'),
        'enabled?': type('string'),
        'mtu?': type('string'),
        'mgmt_only?': type('string'),
        'poe_mode?': type('string'),
        'poe_type?': type('string'),
        'mode?': type('string'),
        'rf_role?': type('string'),
        'rf_channel?': type('string'),
        'rf_channel_frequency?': type('string'),
        'rf_channel_width?': type('string'),
        'tx_power?': type('string'),
        'description?': type('string'),
        'cable_end?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'rack_id?': type('string'),
        'rack?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'virtual_chassis_id?': type('string'),
        'virtual_chassis?': type('string'),
        'module_id?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'tag?': type('string'),
        'cabled?': type('string'),
        'occupied?': type('string'),
        'connected?': type('string'),
        'kind?': type('string'),
        'parent_id?': type('string'),
        'bridge_id?': type('string'),
        'lag_id?': type('string'),
        'speed?': type('string'),
        'duplex?': type('string'),
        'mac_address?': type('string'),
        'wwn?': type('string'),
        'vlan_id?': type('string'),
        'vlan?': type('string'),
        'vrf_id?': type('string'),
        'vrf?': type('string'),
        'vdc_id?': type('string'),
        'vdc_identifier?': type('string'),
        'vdc?': type('string'),
        'l2vpn_id?': type('string'),
        'l2vpn?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'label__n?': type('string'),
        'label__ic?': type('string'),
        'label__nic?': type('string'),
        'label__iew?': type('string'),
        'label__niew?': type('string'),
        'label__isw?': type('string'),
        'label__nisw?': type('string'),
        'label__ie?': type('string'),
        'label__nie?': type('string'),
        'label__empty?': type('string'),
        'type__n?': type('string'),
        'mtu__n?': type('string'),
        'mtu__lte?': type('string'),
        'mtu__lt?': type('string'),
        'mtu__gte?': type('string'),
        'mtu__gt?': type('string'),
        'poe_mode__n?': type('string'),
        'poe_type__n?': type('string'),
        'mode__n?': type('string'),
        'rf_role__n?': type('string'),
        'rf_channel__n?': type('string'),
        'rf_channel_frequency__n?': type('string'),
        'rf_channel_frequency__lte?': type('string'),
        'rf_channel_frequency__lt?': type('string'),
        'rf_channel_frequency__gte?': type('string'),
        'rf_channel_frequency__gt?': type('string'),
        'rf_channel_width__n?': type('string'),
        'rf_channel_width__lte?': type('string'),
        'rf_channel_width__lt?': type('string'),
        'rf_channel_width__gte?': type('string'),
        'rf_channel_width__gt?': type('string'),
        'tx_power__n?': type('string'),
        'tx_power__lte?': type('string'),
        'tx_power__lt?': type('string'),
        'tx_power__gte?': type('string'),
        'tx_power__gt?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'cable_end__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'location__n?': type('string'),
        'rack_id__n?': type('string'),
        'rack__n?': type('string'),
        'virtual_chassis_id__n?': type('string'),
        'virtual_chassis__n?': type('string'),
        'module_id__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'parent_id__n?': type('string'),
        'bridge_id__n?': type('string'),
        'lag_id__n?': type('string'),
        'speed__n?': type('string'),
        'speed__lte?': type('string'),
        'speed__lt?': type('string'),
        'speed__gte?': type('string'),
        'speed__gt?': type('string'),
        'duplex__n?': type('string'),
        'mac_address__n?': type('string'),
        'mac_address__ic?': type('string'),
        'mac_address__nic?': type('string'),
        'mac_address__iew?': type('string'),
        'mac_address__niew?': type('string'),
        'mac_address__isw?': type('string'),
        'mac_address__nisw?': type('string'),
        'mac_address__ie?': type('string'),
        'mac_address__nie?': type('string'),
        'wwn__n?': type('string'),
        'wwn__ic?': type('string'),
        'wwn__nic?': type('string'),
        'wwn__iew?': type('string'),
        'wwn__niew?': type('string'),
        'wwn__isw?': type('string'),
        'wwn__nisw?': type('string'),
        'wwn__ie?': type('string'),
        'wwn__nie?': type('string'),
        'vrf_id__n?': type('string'),
        'vrf__n?': type('string'),
        'vdc_id__n?': type('string'),
        'vdc_identifier__n?': type('string'),
        'vdc__n?': type('string'),
        'l2vpn_id__n?': type('string'),
        'l2vpn__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(InterfaceSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InterfaceSchema),
  putDcimInterfacesId: oc
    .route({ method: 'PUT', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'bridge?': type('number.integer | null'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'connected_endpoints?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
        'connected_endpoints_reachable?': type('boolean'),
        'connected_endpoints_type?': type('string'),
        'count_fhrp_groups?': type('number.integer'),
        'count_ipaddresses?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'duplex?': type("'half' | 'full' | 'auto' | null"),
        'enabled?': type('boolean'),
        'l2vpn_termination?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'lag?': type('number.integer | null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mac_address?': type('string | null'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'mgmt_only?': type('boolean').describe(
          'This interface is used only for out-of-band management',
        ),
        'mode?': type("'access' | 'tagged' | 'tagged-all'"),
        'module?': type('number.integer | null'),
        'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'parent?': type('number.integer | null'),
        'poe_mode?': type("'pd' | 'pse'"),
        'poe_type?': type(
          "'type1-ieee802.3af' | 'type2-ieee802.3at' | 'type2-ieee802.3az' | 'type3-ieee802.3bt' | 'type4-ieee802.3bt' | 'passive-24v-2pair' | 'passive-24v-4pair' | 'passive-48v-2pair' | 'passive-48v-4pair'",
        ),
        'rf_channel?': type.enumerated(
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
        ),
        'rf_channel_frequency?': type('number | null'),
        'rf_channel_width?': type('number | null'),
        'rf_role?': type("'ap' | 'station'"),
        'speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        'tagged_vlans?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(NestedTagSchema).array(),
        'tx_power?': type('number.integer >= 0 & number.integer <= 127 | null'),
        type: type.enumerated(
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
        ),
        'untagged_vlan?': type('number.integer | null'),
        'url?': type('string.url'),
        vdcs: type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'vrf?': type('number.integer | null'),
        'wireless_lans?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'wireless_link?': type('number.integer | null'),
        'wwn?': type('string | null').describe('64-bit World Wide Name'),
      }),
    )
    .output(InterfaceSchema),
  deleteDcimInterfacesId: oc
    .route({ method: 'DELETE', path: '/dcim/interfaces/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimInterfacesId: oc
    .route({ method: 'PATCH', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'bridge?': type('number.integer | null'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'connected_endpoints?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
        'connected_endpoints_reachable?': type('boolean'),
        'connected_endpoints_type?': type('string'),
        'count_fhrp_groups?': type('number.integer'),
        'count_ipaddresses?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'duplex?': type("'half' | 'full' | 'auto' | null"),
        'enabled?': type('boolean'),
        'l2vpn_termination?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'lag?': type('number.integer | null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mac_address?': type('string | null'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'mgmt_only?': type('boolean').describe(
          'This interface is used only for out-of-band management',
        ),
        'mode?': type("'access' | 'tagged' | 'tagged-all'"),
        'module?': type('number.integer | null'),
        'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'parent?': type('number.integer | null'),
        'poe_mode?': type("'pd' | 'pse'"),
        'poe_type?': type(
          "'type1-ieee802.3af' | 'type2-ieee802.3at' | 'type2-ieee802.3az' | 'type3-ieee802.3bt' | 'type4-ieee802.3bt' | 'passive-24v-2pair' | 'passive-24v-4pair' | 'passive-48v-2pair' | 'passive-48v-4pair'",
        ),
        'rf_channel?': type.enumerated(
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
        ),
        'rf_channel_frequency?': type('number | null'),
        'rf_channel_width?': type('number | null'),
        'rf_role?': type("'ap' | 'station'"),
        'speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        'tagged_vlans?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(NestedTagSchema).array(),
        'tx_power?': type('number.integer >= 0 & number.integer <= 127 | null'),
        type: type.enumerated(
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
        ),
        'untagged_vlan?': type('number.integer | null'),
        'url?': type('string.url'),
        vdcs: type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'vrf?': type('number.integer | null'),
        'wireless_lans?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'wireless_link?': type('number.integer | null'),
        'wwn?': type('string | null').describe('64-bit World Wide Name'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InterfaceSchema),
  getDcimInventoryItemRoles: oc
    .route({ method: 'GET', path: '/dcim/inventory-item-roles/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'color?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'color__n?': type('string'),
        'color__ic?': type('string'),
        'color__nic?': type('string'),
        'color__iew?': type('string'),
        'color__niew?': type('string'),
        'color__isw?': type('string'),
        'color__nisw?': type('string'),
        'color__ie?': type('string'),
        'color__nie?': type('string'),
        'color__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(InventoryItemRoleSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InventoryItemRoleSchema),
  putDcimInventoryItemRolesId: oc
    .route({ method: 'PUT', path: '/dcim/inventory-item-roles/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'inventoryitem_count?': type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimInventoryItemRolesId: oc
    .route({ method: 'PATCH', path: '/dcim/inventory-item-roles/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'inventoryitem_count?': type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(InventoryItemRoleSchema),
  getDcimInventoryItemTemplates: oc
    .route({ method: 'GET', path: '/dcim/inventory-item-templates/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'label?': type('string'),
        'part_id?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'devicetype_id?': type('string'),
        'parent_id?': type('string'),
        'manufacturer_id?': type('string'),
        'manufacturer?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'component_type?': type('string'),
        'component_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'label__n?': type('string'),
        'label__ic?': type('string'),
        'label__nic?': type('string'),
        'label__iew?': type('string'),
        'label__niew?': type('string'),
        'label__isw?': type('string'),
        'label__nisw?': type('string'),
        'label__ie?': type('string'),
        'label__nie?': type('string'),
        'label__empty?': type('string'),
        'part_id__n?': type('string'),
        'part_id__ic?': type('string'),
        'part_id__nic?': type('string'),
        'part_id__iew?': type('string'),
        'part_id__niew?': type('string'),
        'part_id__isw?': type('string'),
        'part_id__nisw?': type('string'),
        'part_id__ie?': type('string'),
        'part_id__nie?': type('string'),
        'part_id__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'devicetype_id__n?': type('string'),
        'parent_id__n?': type('string'),
        'manufacturer_id__n?': type('string'),
        'manufacturer__n?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'component_type__n?': type('string'),
        'component_id__n?': type('string'),
        'component_id__lte?': type('string'),
        'component_id__lt?': type('string'),
        'component_id__gte?': type('string'),
        'component_id__gt?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(InventoryItemTemplateSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InventoryItemTemplateSchema),
  putDcimInventoryItemTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/inventory-item-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'component?': type({}),
        'component_id?': type('number.integer >= 0 & number.integer <= 9223372036854776000 | null'),
        'component_type?': type('string | null'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device_type: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'manufacturer?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'parent?': type('number.integer | null'),
        'part_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Manufacturer-assigned part identifier'),
        'role?': type('number.integer | null'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimInventoryItemTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/inventory-item-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'component?': type({}),
        'component_id?': type('number.integer >= 0 & number.integer <= 9223372036854776000 | null'),
        'component_type?': type('string | null'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device_type: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'manufacturer?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'parent?': type('number.integer | null'),
        'part_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Manufacturer-assigned part identifier'),
        'role?': type('number.integer | null'),
        'url?': type('string.url'),
      }),
    )
    .output(InventoryItemTemplateSchema),
  getDcimInventoryItems: oc
    .route({ method: 'GET', path: '/dcim/inventory-items/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'label?': type('string'),
        'part_id?': type('string'),
        'asset_tag?': type('string'),
        'discovered?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'rack_id?': type('string'),
        'rack?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'virtual_chassis_id?': type('string'),
        'virtual_chassis?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'tag?': type('string'),
        'parent_id?': type('string'),
        'manufacturer_id?': type('string'),
        'manufacturer?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'component_type?': type('string'),
        'component_id?': type('string'),
        'serial?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'label__n?': type('string'),
        'label__ic?': type('string'),
        'label__nic?': type('string'),
        'label__iew?': type('string'),
        'label__niew?': type('string'),
        'label__isw?': type('string'),
        'label__nisw?': type('string'),
        'label__ie?': type('string'),
        'label__nie?': type('string'),
        'label__empty?': type('string'),
        'part_id__n?': type('string'),
        'part_id__ic?': type('string'),
        'part_id__nic?': type('string'),
        'part_id__iew?': type('string'),
        'part_id__niew?': type('string'),
        'part_id__isw?': type('string'),
        'part_id__nisw?': type('string'),
        'part_id__ie?': type('string'),
        'part_id__nie?': type('string'),
        'part_id__empty?': type('string'),
        'asset_tag__n?': type('string'),
        'asset_tag__ic?': type('string'),
        'asset_tag__nic?': type('string'),
        'asset_tag__iew?': type('string'),
        'asset_tag__niew?': type('string'),
        'asset_tag__isw?': type('string'),
        'asset_tag__nisw?': type('string'),
        'asset_tag__ie?': type('string'),
        'asset_tag__nie?': type('string'),
        'asset_tag__empty?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'location__n?': type('string'),
        'rack_id__n?': type('string'),
        'rack__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'virtual_chassis_id__n?': type('string'),
        'virtual_chassis__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'parent_id__n?': type('string'),
        'manufacturer_id__n?': type('string'),
        'manufacturer__n?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'component_type__n?': type('string'),
        'component_id__n?': type('string'),
        'component_id__lte?': type('string'),
        'component_id__lt?': type('string'),
        'component_id__gte?': type('string'),
        'component_id__gt?': type('string'),
        'serial__n?': type('string'),
        'serial__ic?': type('string'),
        'serial__nic?': type('string'),
        'serial__iew?': type('string'),
        'serial__niew?': type('string'),
        'serial__isw?': type('string'),
        'serial__nisw?': type('string'),
        'serial__ie?': type('string'),
        'serial__nie?': type('string'),
        'serial__empty?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(InventoryItemSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(InventoryItemSchema),
  putDcimInventoryItemsId: oc
    .route({ method: 'PUT', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'asset_tag?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('A unique tag used to identify this item'),
        'component?': type({}),
        'component_id?': type('number.integer >= 0 & number.integer <= 9223372036854776000 | null'),
        'component_type?': type('string | null'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'discovered?': type('boolean').describe('This item was automatically discovered'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'manufacturer?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'parent?': type('number.integer | null'),
        'part_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Manufacturer-assigned part identifier'),
        'role?': type('number.integer | null'),
        'serial?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimInventoryItemsId: oc
    .route({ method: 'PATCH', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'asset_tag?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('A unique tag used to identify this item'),
        'component?': type({}),
        'component_id?': type('number.integer >= 0 & number.integer <= 9223372036854776000 | null'),
        'component_type?': type('string | null'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'discovered?': type('boolean').describe('This item was automatically discovered'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'manufacturer?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'parent?': type('number.integer | null'),
        'part_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Manufacturer-assigned part identifier'),
        'role?': type('number.integer | null'),
        'serial?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(InventoryItemSchema),
  getDcimLocations: oc
    .route({ method: 'GET', path: '/dcim/locations/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'status?': type('string'),
        'description?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'parent_id?': type('string'),
        'parent?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'status__n?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'parent_id__n?': type('string'),
        'parent__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(LocationSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(LocationSchema),
  putDcimLocationsId: oc
    .route({ method: 'PUT', path: '/dcim/locations/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': type('number.integer | null'),
        'rack_count?': type('number.integer'),
        site: type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'status?': type("'planned' | 'staging' | 'active' | 'decommissioning' | 'retired'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
      }),
    )
    .output(LocationSchema),
  deleteDcimLocationsId: oc
    .route({ method: 'DELETE', path: '/dcim/locations/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimLocationsId: oc
    .route({ method: 'PATCH', path: '/dcim/locations/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': type('number.integer | null'),
        'rack_count?': type('number.integer'),
        site: type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'status?': type("'planned' | 'staging' | 'active' | 'decommissioning' | 'retired'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
      }),
    )
    .output(LocationSchema),
  getDcimManufacturers: oc
    .route({ method: 'GET', path: '/dcim/manufacturers/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ManufacturerSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ManufacturerSchema),
  putDcimManufacturersId: oc
    .route({ method: 'PUT', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'devicetype_count?': type('number.integer'),
        'display?': type('string'),
        'inventoryitem_count?': type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'platform_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimManufacturersId: oc
    .route({ method: 'PATCH', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'devicetype_count?': type('number.integer'),
        'display?': type('string'),
        'inventoryitem_count?': type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'platform_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(ManufacturerSchema),
  getDcimModuleBayTemplates: oc
    .route({ method: 'GET', path: '/dcim/module-bay-templates/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'devicetype_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'devicetype_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ModuleBayTemplateSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ModuleBayTemplateSchema),
  putDcimModuleBayTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/module-bay-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device_type: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'position?': type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Identifier to reference when renaming installed components'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimModuleBayTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/module-bay-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device_type: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'position?': type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Identifier to reference when renaming installed components'),
        'url?': type('string.url'),
      }),
    )
    .output(ModuleBayTemplateSchema),
  getDcimModuleBays: oc
    .route({ method: 'GET', path: '/dcim/module-bays/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'label?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'rack_id?': type('string'),
        'rack?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'virtual_chassis_id?': type('string'),
        'virtual_chassis?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'tag?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'label__n?': type('string'),
        'label__ic?': type('string'),
        'label__nic?': type('string'),
        'label__iew?': type('string'),
        'label__niew?': type('string'),
        'label__isw?': type('string'),
        'label__nisw?': type('string'),
        'label__ie?': type('string'),
        'label__nie?': type('string'),
        'label__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'location__n?': type('string'),
        'rack_id__n?': type('string'),
        'rack__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'virtual_chassis_id__n?': type('string'),
        'virtual_chassis__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ModuleBaySchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ModuleBaySchema),
  putDcimModuleBaysId: oc
    .route({ method: 'PUT', path: '/dcim/module-bays/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        installed_module: type('number.integer'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'position?': type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Identifier to reference when renaming installed components'),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimModuleBaysId: oc
    .route({ method: 'PATCH', path: '/dcim/module-bays/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        installed_module: type('number.integer'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'position?': type('string')
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Identifier to reference when renaming installed components'),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(ModuleBaySchema),
  getDcimModuleTypes: oc
    .route({ method: 'GET', path: '/dcim/module-types/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'model?': type('string'),
        'part_number?': type('string'),
        'weight?': type('string'),
        'weight_unit?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'manufacturer_id?': type('string'),
        'manufacturer?': type('string'),
        'console_ports?': type('string'),
        'console_server_ports?': type('string'),
        'power_ports?': type('string'),
        'power_outlets?': type('string'),
        'interfaces?': type('string'),
        'pass_through_ports?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'model__n?': type('string'),
        'model__ic?': type('string'),
        'model__nic?': type('string'),
        'model__iew?': type('string'),
        'model__niew?': type('string'),
        'model__isw?': type('string'),
        'model__nisw?': type('string'),
        'model__ie?': type('string'),
        'model__nie?': type('string'),
        'model__empty?': type('string'),
        'part_number__n?': type('string'),
        'part_number__ic?': type('string'),
        'part_number__nic?': type('string'),
        'part_number__iew?': type('string'),
        'part_number__niew?': type('string'),
        'part_number__isw?': type('string'),
        'part_number__nisw?': type('string'),
        'part_number__ie?': type('string'),
        'part_number__nie?': type('string'),
        'part_number__empty?': type('string'),
        'weight__n?': type('string'),
        'weight__lte?': type('string'),
        'weight__lt?': type('string'),
        'weight__gte?': type('string'),
        'weight__gt?': type('string'),
        'weight_unit__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'manufacturer_id__n?': type('string'),
        'manufacturer__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ModuleTypeSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ModuleTypeSchema),
  putDcimModuleTypesId: oc
    .route({ method: 'PUT', path: '/dcim/module-types/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        manufacturer: type('number.integer'),
        model: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'part_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Discrete part number (optional)'),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'weight?': type('number | null'),
        'weight_unit?': type("'kg' | 'g' | 'lb' | 'oz'"),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimModuleTypesId: oc
    .route({ method: 'PATCH', path: '/dcim/module-types/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        manufacturer: type('number.integer'),
        model: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'part_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Discrete part number (optional)'),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'weight?': type('number | null'),
        'weight_unit?': type("'kg' | 'g' | 'lb' | 'oz'"),
      }),
    )
    .output(ModuleTypeSchema),
  getDcimModules: oc
    .route({ method: 'GET', path: '/dcim/modules/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'status?': type('string'),
        'asset_tag?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'manufacturer_id?': type('string'),
        'manufacturer?': type('string'),
        'module_type_id?': type('string'),
        'module_type?': type('string'),
        'module_bay_id?': type('string'),
        'device_id?': type('string'),
        'serial?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'status__n?': type('string'),
        'asset_tag__n?': type('string'),
        'asset_tag__ic?': type('string'),
        'asset_tag__nic?': type('string'),
        'asset_tag__iew?': type('string'),
        'asset_tag__niew?': type('string'),
        'asset_tag__isw?': type('string'),
        'asset_tag__nisw?': type('string'),
        'asset_tag__ie?': type('string'),
        'asset_tag__nie?': type('string'),
        'asset_tag__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'manufacturer_id__n?': type('string'),
        'manufacturer__n?': type('string'),
        'module_type_id__n?': type('string'),
        'module_type__n?': type('string'),
        'module_bay_id__n?': type('string'),
        'device_id__n?': type('string'),
        'serial__n?': type('string'),
        'serial__ic?': type('string'),
        'serial__nic?': type('string'),
        'serial__iew?': type('string'),
        'serial__niew?': type('string'),
        'serial__isw?': type('string'),
        'serial__nisw?': type('string'),
        'serial__ie?': type('string'),
        'serial__nie?': type('string'),
        'serial__empty?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ModuleSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ModuleSchema),
  putDcimModulesId: oc
    .route({ method: 'PUT', path: '/dcim/modules/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'asset_tag?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('A unique tag used to identify this device'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        module_bay: type('number.integer'),
        module_type: type('number.integer'),
        'serial?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'status?': type(
          "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'",
        ),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(ModuleSchema),
  deleteDcimModulesId: oc
    .route({ method: 'DELETE', path: '/dcim/modules/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimModulesId: oc
    .route({ method: 'PATCH', path: '/dcim/modules/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'asset_tag?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('A unique tag used to identify this device'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        module_bay: type('number.integer'),
        module_type: type('number.integer'),
        'serial?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'status?': type(
          "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'",
        ),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(ModuleSchema),
  getDcimPlatforms: oc
    .route({ method: 'GET', path: '/dcim/platforms/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'napalm_driver?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'manufacturer_id?': type('string'),
        'manufacturer?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'napalm_driver__n?': type('string'),
        'napalm_driver__ic?': type('string'),
        'napalm_driver__nic?': type('string'),
        'napalm_driver__iew?': type('string'),
        'napalm_driver__niew?': type('string'),
        'napalm_driver__isw?': type('string'),
        'napalm_driver__nisw?': type('string'),
        'napalm_driver__ie?': type('string'),
        'napalm_driver__nie?': type('string'),
        'napalm_driver__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'manufacturer_id__n?': type('string'),
        'manufacturer__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PlatformSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PlatformSchema),
  putDcimPlatformsId: oc
    .route({ method: 'PUT', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'manufacturer?': type('number.integer | null').describe(
          'Optionally limit this platform to devices of a certain manufacturer',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'napalm_args?': type(type({}))
          .or('null')
          .describe('Additional arguments to pass when initiating the NAPALM driver (JSON format)'),
        'napalm_driver?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the NAPALM driver to use when interacting with devices'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'virtualmachine_count?': type('number.integer'),
      }),
    )
    .output(PlatformSchema),
  deleteDcimPlatformsId: oc
    .route({ method: 'DELETE', path: '/dcim/platforms/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimPlatformsId: oc
    .route({ method: 'PATCH', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'manufacturer?': type('number.integer | null').describe(
          'Optionally limit this platform to devices of a certain manufacturer',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'napalm_args?': type(type({}))
          .or('null')
          .describe('Additional arguments to pass when initiating the NAPALM driver (JSON format)'),
        'napalm_driver?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the NAPALM driver to use when interacting with devices'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'virtualmachine_count?': type('number.integer'),
      }),
    )
    .output(PlatformSchema),
  getDcimPowerFeeds: oc
    .route({ method: 'GET', path: '/dcim/power-feeds/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'status?': type('string'),
        'type?': type('string'),
        'supply?': type('string'),
        'phase?': type('string'),
        'voltage?': type('string'),
        'amperage?': type('string'),
        'max_utilization?': type('string'),
        'cable_end?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'cabled?': type('string'),
        'occupied?': type('string'),
        'connected?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'power_panel_id?': type('string'),
        'rack_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'status__n?': type('string'),
        'type__n?': type('string'),
        'supply__n?': type('string'),
        'phase__n?': type('string'),
        'voltage__n?': type('string'),
        'voltage__lte?': type('string'),
        'voltage__lt?': type('string'),
        'voltage__gte?': type('string'),
        'voltage__gt?': type('string'),
        'amperage__n?': type('string'),
        'amperage__lte?': type('string'),
        'amperage__lt?': type('string'),
        'amperage__gte?': type('string'),
        'amperage__gt?': type('string'),
        'max_utilization__n?': type('string'),
        'max_utilization__lte?': type('string'),
        'max_utilization__lt?': type('string'),
        'max_utilization__gte?': type('string'),
        'max_utilization__gt?': type('string'),
        'cable_end__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'power_panel_id__n?': type('string'),
        'rack_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PowerFeedSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PowerFeedSchema),
  putDcimPowerFeedsId: oc
    .route({ method: 'PUT', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'amperage?': type('number.integer >= 1 & number.integer <= 32767'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'comments?': type('string'),
        'connected_endpoints?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
        'connected_endpoints_reachable?': type('boolean'),
        'connected_endpoints_type?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'max_utilization?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum permissible draw (percentage)',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'phase?': type("'single-phase' | 'three-phase'"),
        power_panel: type('number.integer'),
        'rack?': type('number.integer | null'),
        'status?': type("'offline' | 'active' | 'planned' | 'failed'"),
        'supply?': type("'ac' | 'dc'"),
        'tags?': type(NestedTagSchema).array(),
        'type?': type("'primary' | 'redundant'"),
        'url?': type('string.url'),
        'voltage?': type('number.integer >= -32768 & number.integer <= 32767'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimPowerFeedsId: oc
    .route({ method: 'PATCH', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'amperage?': type('number.integer >= 1 & number.integer <= 32767'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'comments?': type('string'),
        'connected_endpoints?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
        'connected_endpoints_reachable?': type('boolean'),
        'connected_endpoints_type?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'max_utilization?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum permissible draw (percentage)',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'phase?': type("'single-phase' | 'three-phase'"),
        power_panel: type('number.integer'),
        'rack?': type('number.integer | null'),
        'status?': type("'offline' | 'active' | 'planned' | 'failed'"),
        'supply?': type("'ac' | 'dc'"),
        'tags?': type(NestedTagSchema).array(),
        'type?': type("'primary' | 'redundant'"),
        'url?': type('string.url'),
        'voltage?': type('number.integer >= -32768 & number.integer <= 32767'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PowerFeedSchema),
  getDcimPowerOutletTemplates: oc
    .route({ method: 'GET', path: '/dcim/power-outlet-templates/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'feed_leg?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'devicetype_id?': type('string'),
        'moduletype_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'type__n?': type('string'),
        'feed_leg__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'devicetype_id__n?': type('string'),
        'moduletype_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PowerOutletTemplateSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PowerOutletTemplateSchema),
  putDcimPowerOutletTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'power_port?': type('number.integer | null'),
        'type?': type.enumerated(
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
        ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimPowerOutletTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'power_port?': type('number.integer | null'),
        'type?': type.enumerated(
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
        ),
        'url?': type('string.url'),
      }),
    )
    .output(PowerOutletTemplateSchema),
  getDcimPowerOutlets: oc
    .route({ method: 'GET', path: '/dcim/power-outlets/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'label?': type('string'),
        'feed_leg?': type('string'),
        'description?': type('string'),
        'cable_end?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'rack_id?': type('string'),
        'rack?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'virtual_chassis_id?': type('string'),
        'virtual_chassis?': type('string'),
        'module_id?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'tag?': type('string'),
        'cabled?': type('string'),
        'occupied?': type('string'),
        'connected?': type('string'),
        'type?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'label__n?': type('string'),
        'label__ic?': type('string'),
        'label__nic?': type('string'),
        'label__iew?': type('string'),
        'label__niew?': type('string'),
        'label__isw?': type('string'),
        'label__nisw?': type('string'),
        'label__ie?': type('string'),
        'label__nie?': type('string'),
        'label__empty?': type('string'),
        'feed_leg__n?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'cable_end__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'location__n?': type('string'),
        'rack_id__n?': type('string'),
        'rack__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'virtual_chassis_id__n?': type('string'),
        'virtual_chassis__n?': type('string'),
        'module_id__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'type__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PowerOutletSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PowerOutletSchema),
  putDcimPowerOutletsId: oc
    .route({ method: 'PUT', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'connected_endpoints?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
        'connected_endpoints_reachable?': type('boolean'),
        'connected_endpoints_type?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'module?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'power_port?': type('number.integer | null'),
        'tags?': type(NestedTagSchema).array(),
        'type?': type
          .enumerated(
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
          )
          .describe('Physical port type'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimPowerOutletsId: oc
    .route({ method: 'PATCH', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'connected_endpoints?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
        'connected_endpoints_reachable?': type('boolean'),
        'connected_endpoints_type?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'module?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'power_port?': type('number.integer | null'),
        'tags?': type(NestedTagSchema).array(),
        'type?': type
          .enumerated(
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
          )
          .describe('Physical port type'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PowerOutletSchema),
  getDcimPowerPanels: oc
    .route({ method: 'GET', path: '/dcim/power-panels/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PowerPanelSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PowerPanelSchema),
  putDcimPowerPanelsId: oc
    .route({ method: 'PUT', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'location?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'powerfeed_count?': type('number.integer'),
        site: type('number.integer'),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimPowerPanelsId: oc
    .route({ method: 'PATCH', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'location?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'powerfeed_count?': type('number.integer'),
        site: type('number.integer'),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(PowerPanelSchema),
  getDcimPowerPortTemplates: oc
    .route({ method: 'GET', path: '/dcim/power-port-templates/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'maximum_draw?': type('string'),
        'allocated_draw?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'devicetype_id?': type('string'),
        'moduletype_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'type__n?': type('string'),
        'maximum_draw__n?': type('string'),
        'maximum_draw__lte?': type('string'),
        'maximum_draw__lt?': type('string'),
        'maximum_draw__gte?': type('string'),
        'maximum_draw__gt?': type('string'),
        'allocated_draw__n?': type('string'),
        'allocated_draw__lte?': type('string'),
        'allocated_draw__lt?': type('string'),
        'allocated_draw__gte?': type('string'),
        'allocated_draw__gt?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'devicetype_id__n?': type('string'),
        'moduletype_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PowerPortTemplateSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PowerPortTemplateSchema),
  putDcimPowerPortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Allocated power draw (watts)',
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Maximum power draw (watts)',
        ),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'type?': type.enumerated(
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
        ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimPowerPortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Allocated power draw (watts)',
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Maximum power draw (watts)',
        ),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'type?': type.enumerated(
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
        ),
        'url?': type('string.url'),
      }),
    )
    .output(PowerPortTemplateSchema),
  getDcimPowerPorts: oc
    .route({ method: 'GET', path: '/dcim/power-ports/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'label?': type('string'),
        'maximum_draw?': type('string'),
        'allocated_draw?': type('string'),
        'description?': type('string'),
        'cable_end?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'rack_id?': type('string'),
        'rack?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'virtual_chassis_id?': type('string'),
        'virtual_chassis?': type('string'),
        'module_id?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'tag?': type('string'),
        'cabled?': type('string'),
        'occupied?': type('string'),
        'connected?': type('string'),
        'type?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'label__n?': type('string'),
        'label__ic?': type('string'),
        'label__nic?': type('string'),
        'label__iew?': type('string'),
        'label__niew?': type('string'),
        'label__isw?': type('string'),
        'label__nisw?': type('string'),
        'label__ie?': type('string'),
        'label__nie?': type('string'),
        'label__empty?': type('string'),
        'maximum_draw__n?': type('string'),
        'maximum_draw__lte?': type('string'),
        'maximum_draw__lt?': type('string'),
        'maximum_draw__gte?': type('string'),
        'maximum_draw__gt?': type('string'),
        'allocated_draw__n?': type('string'),
        'allocated_draw__lte?': type('string'),
        'allocated_draw__lt?': type('string'),
        'allocated_draw__gte?': type('string'),
        'allocated_draw__gt?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'cable_end__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'location__n?': type('string'),
        'rack_id__n?': type('string'),
        'rack__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'virtual_chassis_id__n?': type('string'),
        'virtual_chassis__n?': type('string'),
        'module_id__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'type__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PowerPortSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PowerPortSchema),
  putDcimPowerPortsId: oc
    .route({ method: 'PUT', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Allocated power draw (watts)',
        ),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'connected_endpoints?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
        'connected_endpoints_reachable?': type('boolean'),
        'connected_endpoints_type?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Maximum power draw (watts)',
        ),
        'module?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'tags?': type(NestedTagSchema).array(),
        'type?': type
          .enumerated(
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
          )
          .describe('Physical port type'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimPowerPortsId: oc
    .route({ method: 'PATCH', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Allocated power draw (watts)',
        ),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'connected_endpoints?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the type of connected object.\n'),
        'connected_endpoints_reachable?': type('boolean'),
        'connected_endpoints_type?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Maximum power draw (watts)',
        ),
        'module?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'tags?': type(NestedTagSchema).array(),
        'type?': type
          .enumerated(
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
          )
          .describe('Physical port type'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PowerPortSchema),
  getDcimRackReservations: oc
    .route({ method: 'GET', path: '/dcim/rack-reservations/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'created?': type('string'),
        'description?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'rack_id?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'user_id?': type('string'),
        'user?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'rack_id__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'location_id__n?': type('string'),
        'location__n?': type('string'),
        'user_id__n?': type('string'),
        'user__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(RackReservationSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RackReservationSchema),
  putDcimRackReservationsId: oc
    .route({ method: 'PUT', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        description: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        rack: type('number.integer'),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        units: type('number.integer >= 0 & number.integer <= 32767').array(),
        'url?': type('string.url'),
        user: type('number.integer'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimRackReservationsId: oc
    .route({ method: 'PATCH', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        description: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        rack: type('number.integer'),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        units: type('number.integer >= 0 & number.integer <= 32767').array(),
        'url?': type('string.url'),
        user: type('number.integer'),
      }),
    )
    .output(RackReservationSchema),
  getDcimRackRoles: oc
    .route({ method: 'GET', path: '/dcim/rack-roles/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'color?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'color__n?': type('string'),
        'color__ic?': type('string'),
        'color__nic?': type('string'),
        'color__iew?': type('string'),
        'color__niew?': type('string'),
        'color__isw?': type('string'),
        'color__nisw?': type('string'),
        'color__ie?': type('string'),
        'color__nie?': type('string'),
        'color__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(RackRoleSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RackRoleSchema),
  putDcimRackRolesId: oc
    .route({ method: 'PUT', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'rack_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(RackRoleSchema),
  deleteDcimRackRolesId: oc
    .route({ method: 'DELETE', path: '/dcim/rack-roles/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimRackRolesId: oc
    .route({ method: 'PATCH', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'rack_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(RackRoleSchema),
  getDcimRacks: oc
    .route({ method: 'GET', path: '/dcim/racks/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'facility_id?': type('string'),
        'asset_tag?': type('string'),
        'u_height?': type('string'),
        'desc_units?': type('string'),
        'outer_width?': type('string'),
        'outer_depth?': type('string'),
        'outer_unit?': type('string'),
        'mounting_depth?': type('string'),
        'weight?': type('string'),
        'max_weight?': type('string'),
        'weight_unit?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'status?': type('string'),
        'type?': type('string'),
        'width?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'serial?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'facility_id__n?': type('string'),
        'facility_id__ic?': type('string'),
        'facility_id__nic?': type('string'),
        'facility_id__iew?': type('string'),
        'facility_id__niew?': type('string'),
        'facility_id__isw?': type('string'),
        'facility_id__nisw?': type('string'),
        'facility_id__ie?': type('string'),
        'facility_id__nie?': type('string'),
        'facility_id__empty?': type('string'),
        'asset_tag__n?': type('string'),
        'asset_tag__ic?': type('string'),
        'asset_tag__nic?': type('string'),
        'asset_tag__iew?': type('string'),
        'asset_tag__niew?': type('string'),
        'asset_tag__isw?': type('string'),
        'asset_tag__nisw?': type('string'),
        'asset_tag__ie?': type('string'),
        'asset_tag__nie?': type('string'),
        'asset_tag__empty?': type('string'),
        'u_height__n?': type('string'),
        'u_height__lte?': type('string'),
        'u_height__lt?': type('string'),
        'u_height__gte?': type('string'),
        'u_height__gt?': type('string'),
        'outer_width__n?': type('string'),
        'outer_width__lte?': type('string'),
        'outer_width__lt?': type('string'),
        'outer_width__gte?': type('string'),
        'outer_width__gt?': type('string'),
        'outer_depth__n?': type('string'),
        'outer_depth__lte?': type('string'),
        'outer_depth__lt?': type('string'),
        'outer_depth__gte?': type('string'),
        'outer_depth__gt?': type('string'),
        'outer_unit__n?': type('string'),
        'mounting_depth__n?': type('string'),
        'mounting_depth__lte?': type('string'),
        'mounting_depth__lt?': type('string'),
        'mounting_depth__gte?': type('string'),
        'mounting_depth__gt?': type('string'),
        'weight__n?': type('string'),
        'weight__lte?': type('string'),
        'weight__lt?': type('string'),
        'weight__gte?': type('string'),
        'weight__gt?': type('string'),
        'max_weight__n?': type('string'),
        'max_weight__lte?': type('string'),
        'max_weight__lt?': type('string'),
        'max_weight__gte?': type('string'),
        'max_weight__gt?': type('string'),
        'weight_unit__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'location__n?': type('string'),
        'status__n?': type('string'),
        'type__n?': type('string'),
        'width__n?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'serial__n?': type('string'),
        'serial__ic?': type('string'),
        'serial__nic?': type('string'),
        'serial__iew?': type('string'),
        'serial__niew?': type('string'),
        'serial__isw?': type('string'),
        'serial__nisw?': type('string'),
        'serial__ie?': type('string'),
        'serial__nie?': type('string'),
        'serial__empty?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(RackSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RackSchema),
  putDcimRacksId: oc
    .route({ method: 'PUT', path: '/dcim/racks/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'asset_tag?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('A unique tag used to identify this rack'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'desc_units?': type('boolean').describe('Units are numbered top-to-bottom'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'facility_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'location?': type('number.integer | null'),
        'max_weight?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
          'Maximum load capacity for the rack',
        ),
        'mounting_depth?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
          'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'outer_depth?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
          'Outer dimension of rack (depth)',
        ),
        'outer_unit?': type("'mm' | 'in'"),
        'outer_width?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
          'Outer dimension of rack (width)',
        ),
        'powerfeed_count?': type('number.integer'),
        'role?': type('number.integer | null').describe('Functional role'),
        'serial?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        site: type('number.integer'),
        'status?': type("'reserved' | 'available' | 'planned' | 'active' | 'deprecated'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'type?': type(
          "'2-post-frame' | '4-post-frame' | '4-post-cabinet' | 'wall-frame' | 'wall-frame-vertical' | 'wall-cabinet' | 'wall-cabinet-vertical'",
        ),
        'u_height?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Height in rack units',
        ),
        'url?': type('string.url'),
        'weight?': type('number | null'),
        'weight_unit?': type("'kg' | 'g' | 'lb' | 'oz'"),
        'width?': type('10 | 19 | 21 | 23').describe('Rail-to-rail width'),
      }),
    )
    .output(RackSchema),
  deleteDcimRacksId: oc
    .route({ method: 'DELETE', path: '/dcim/racks/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimRacksId: oc
    .route({ method: 'PATCH', path: '/dcim/racks/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'asset_tag?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('A unique tag used to identify this rack'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'desc_units?': type('boolean').describe('Units are numbered top-to-bottom'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'facility_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'location?': type('number.integer | null'),
        'max_weight?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
          'Maximum load capacity for the rack',
        ),
        'mounting_depth?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
          'Maximum depth of a mounted device, in millimeters. For four-post racks, this is the distance between the front and rear rails.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'outer_depth?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
          'Outer dimension of rack (depth)',
        ),
        'outer_unit?': type("'mm' | 'in'"),
        'outer_width?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
          'Outer dimension of rack (width)',
        ),
        'powerfeed_count?': type('number.integer'),
        'role?': type('number.integer | null').describe('Functional role'),
        'serial?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        site: type('number.integer'),
        'status?': type("'reserved' | 'available' | 'planned' | 'active' | 'deprecated'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'type?': type(
          "'2-post-frame' | '4-post-frame' | '4-post-cabinet' | 'wall-frame' | 'wall-frame-vertical' | 'wall-cabinet' | 'wall-cabinet-vertical'",
        ),
        'u_height?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Height in rack units',
        ),
        'url?': type('string.url'),
        'weight?': type('number | null'),
        'weight_unit?': type("'kg' | 'g' | 'lb' | 'oz'"),
        'width?': type('10 | 19 | 21 | 23').describe('Rail-to-rail width'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'face?': type("'front' | 'rear'"),
        'render?': type("'json' | 'svg'"),
        'unit_width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'unit_height?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'legend_width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'margin_width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'exclude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'expand_devices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(RackUnitSchema).array()),
  getDcimRearPortTemplates: oc
    .route({ method: 'GET', path: '/dcim/rear-port-templates/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'color?': type('string'),
        'positions?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'devicetype_id?': type('string'),
        'moduletype_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'type__n?': type('string'),
        'color__n?': type('string'),
        'color__ic?': type('string'),
        'color__nic?': type('string'),
        'color__iew?': type('string'),
        'color__niew?': type('string'),
        'color__isw?': type('string'),
        'color__nisw?': type('string'),
        'color__ie?': type('string'),
        'color__nie?': type('string'),
        'color__empty?': type('string'),
        'positions__n?': type('string'),
        'positions__lte?': type('string'),
        'positions__lt?': type('string'),
        'positions__gte?': type('string'),
        'positions__gt?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'devicetype_id__n?': type('string'),
        'moduletype_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(RearPortTemplateSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RearPortTemplateSchema),
  putDcimRearPortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'positions?': type('number.integer >= 1 & number.integer <= 1024'),
        type: type.enumerated(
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
        ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimRearPortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_type?': type('number.integer | null'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'module_type?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '\n{module} is accepted as a substitution for the module bay position when attached to a module type.\n',
          ),
        'positions?': type('number.integer >= 1 & number.integer <= 1024'),
        type: type.enumerated(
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
        ),
        'url?': type('string.url'),
      }),
    )
    .output(RearPortTemplateSchema),
  getDcimRearPorts: oc
    .route({ method: 'GET', path: '/dcim/rear-ports/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'label?': type('string'),
        'type?': type('string'),
        'color?': type('string'),
        'positions?': type('string'),
        'description?': type('string'),
        'cable_end?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'rack_id?': type('string'),
        'rack?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'virtual_chassis_id?': type('string'),
        'virtual_chassis?': type('string'),
        'module_id?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'tag?': type('string'),
        'cabled?': type('string'),
        'occupied?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'label__n?': type('string'),
        'label__ic?': type('string'),
        'label__nic?': type('string'),
        'label__iew?': type('string'),
        'label__niew?': type('string'),
        'label__isw?': type('string'),
        'label__nisw?': type('string'),
        'label__ie?': type('string'),
        'label__nie?': type('string'),
        'label__empty?': type('string'),
        'type__n?': type('string'),
        'color__n?': type('string'),
        'color__ic?': type('string'),
        'color__nic?': type('string'),
        'color__iew?': type('string'),
        'color__niew?': type('string'),
        'color__isw?': type('string'),
        'color__nisw?': type('string'),
        'color__ie?': type('string'),
        'color__nie?': type('string'),
        'color__empty?': type('string'),
        'positions__n?': type('string'),
        'positions__lte?': type('string'),
        'positions__lt?': type('string'),
        'positions__gte?': type('string'),
        'positions__gt?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'cable_end__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'location__n?': type('string'),
        'rack_id__n?': type('string'),
        'rack__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'virtual_chassis_id__n?': type('string'),
        'virtual_chassis__n?': type('string'),
        'module_id__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(RearPortSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RearPortSchema),
  putDcimRearPortsId: oc
    .route({ method: 'PUT', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'module?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'positions?': type('number.integer >= 1 & number.integer <= 1024'),
        'tags?': type(NestedTagSchema).array(),
        type: type.enumerated(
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
        ),
        'url?': type('string.url'),
      }),
    )
    .output(RearPortSchema),
  deleteDcimRearPortsId: oc
    .route({ method: 'DELETE', path: '/dcim/rear-ports/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimRearPortsId: oc
    .route({ method: 'PATCH', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_occupied?': type('boolean'),
        'cable?': NestedCableSchema,
        'cable_end?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'display?': type('string'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Physical label'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link_peers?': type('string | null')
          .array()
          .describe('\nReturn the appropriate serializer for the link termination model.\n'),
        'link_peers_type?': type('string'),
        'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
        'module?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'positions?': type('number.integer >= 1 & number.integer <= 1024'),
        'tags?': type(NestedTagSchema).array(),
        type: type.enumerated(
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
        ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RearPortSchema),
  getDcimRegions: oc
    .route({ method: 'GET', path: '/dcim/regions/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'parent_id?': type('string'),
        'parent?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'parent_id__n?': type('string'),
        'parent__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(RegionSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RegionSchema),
  putDcimRegionsId: oc
    .route({ method: 'PUT', path: '/dcim/regions/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': type('number.integer | null'),
        'site_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(RegionSchema),
  deleteDcimRegionsId: oc
    .route({ method: 'DELETE', path: '/dcim/regions/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimRegionsId: oc
    .route({ method: 'PATCH', path: '/dcim/regions/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': type('number.integer | null'),
        'site_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(RegionSchema),
  getDcimSiteGroups: oc
    .route({ method: 'GET', path: '/dcim/site-groups/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'parent_id?': type('string'),
        'parent?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'parent_id__n?': type('string'),
        'parent__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(SiteGroupSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SiteGroupSchema),
  putDcimSiteGroupsId: oc
    .route({ method: 'PUT', path: '/dcim/site-groups/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': type('number.integer | null'),
        'site_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimSiteGroupsId: oc
    .route({ method: 'PATCH', path: '/dcim/site-groups/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': type('number.integer | null'),
        'site_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(SiteGroupSchema),
  getDcimSites: oc
    .route({ method: 'GET', path: '/dcim/sites/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'facility?': type('string'),
        'latitude?': type('string'),
        'longitude?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'status?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'group_id?': type('string'),
        'group?': type('string'),
        'asn?': type('string'),
        'asn_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'facility__n?': type('string'),
        'facility__ic?': type('string'),
        'facility__nic?': type('string'),
        'facility__iew?': type('string'),
        'facility__niew?': type('string'),
        'facility__isw?': type('string'),
        'facility__nisw?': type('string'),
        'facility__ie?': type('string'),
        'facility__nie?': type('string'),
        'facility__empty?': type('string'),
        'latitude__n?': type('string'),
        'latitude__lte?': type('string'),
        'latitude__lt?': type('string'),
        'latitude__gte?': type('string'),
        'latitude__gt?': type('string'),
        'longitude__n?': type('string'),
        'longitude__lte?': type('string'),
        'longitude__lt?': type('string'),
        'longitude__gte?': type('string'),
        'longitude__gt?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'status__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'group_id__n?': type('string'),
        'group__n?': type('string'),
        'asn__n?': type('string'),
        'asn_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(SiteSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SiteSchema),
  putDcimSitesId: oc
    .route({ method: 'PUT', path: '/dcim/sites/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'asns?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'circuit_count?': type('number.integer'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'facility?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Local facility ID or description'),
        'group?': type('number.integer | null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'latitude?': type('number | null').describe('GPS coordinate (latitude)'),
        'longitude?': type('number | null').describe('GPS coordinate (longitude)'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'physical_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'prefix_count?': type('number.integer'),
        'rack_count?': type('number.integer'),
        'region?': type('number.integer | null'),
        'shipping_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'status?': type("'planned' | 'staging' | 'active' | 'decommissioning' | 'retired'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'time_zone?': type('string | null'),
        'url?': type('string.url'),
        'virtualmachine_count?': type('number.integer'),
        'vlan_count?': type('number.integer'),
      }),
    )
    .output(SiteSchema),
  deleteDcimSitesId: oc
    .route({ method: 'DELETE', path: '/dcim/sites/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimSitesId: oc
    .route({ method: 'PATCH', path: '/dcim/sites/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'asns?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'circuit_count?': type('number.integer'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'facility?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Local facility ID or description'),
        'group?': type('number.integer | null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'latitude?': type('number | null').describe('GPS coordinate (latitude)'),
        'longitude?': type('number | null').describe('GPS coordinate (longitude)'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'physical_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'prefix_count?': type('number.integer'),
        'rack_count?': type('number.integer'),
        'region?': type('number.integer | null'),
        'shipping_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'status?': type("'planned' | 'staging' | 'active' | 'decommissioning' | 'retired'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'time_zone?': type('string | null'),
        'url?': type('string.url'),
        'virtualmachine_count?': type('number.integer'),
        'vlan_count?': type('number.integer'),
      }),
    )
    .output(SiteSchema),
  getDcimVirtualChassis: oc
    .route({ method: 'GET', path: '/dcim/virtual-chassis/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'domain?': type('string'),
        'name?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'master_id?': type('string'),
        'master?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'domain__n?': type('string'),
        'domain__ic?': type('string'),
        'domain__nic?': type('string'),
        'domain__iew?': type('string'),
        'domain__niew?': type('string'),
        'domain__isw?': type('string'),
        'domain__nisw?': type('string'),
        'domain__ie?': type('string'),
        'domain__nie?': type('string'),
        'domain__empty?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'master_id__n?': type('string'),
        'master__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(VirtualChassisSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(VirtualChassisSchema),
  putDcimVirtualChassisId: oc
    .route({ method: 'PUT', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'domain?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'master?': type('number.integer | null'),
        'member_count?': type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimVirtualChassisId: oc
    .route({ method: 'PATCH', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'domain?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'master?': type('number.integer | null'),
        'member_count?': type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(VirtualChassisSchema),
  getDcimVirtualDeviceContexts: oc
    .route({ method: 'GET', path: '/dcim/virtual-device-contexts/', tags: ['dcim'] })
    .input(
      type({
        'id?': type('string'),
        'device?': type('string'),
        'name?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'device_id?': type('string'),
        'status?': type('string'),
        'has_primary_ip?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'device__n?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'device_id__n?': type('string'),
        'status__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(VirtualDeviceContextSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(VirtualDeviceContextSchema),
  putDcimVirtualDeviceContextsId: oc
    .route({ method: 'PUT', path: '/dcim/virtual-device-contexts/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device?': type('number.integer | null'),
        'display?': type('string'),
        'identifier?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
          'Numeric identifier unique to the parent device',
        ),
        'interface_count?': type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'primary_ip?': type('string'),
        'primary_ip4?': type('number.integer | null'),
        'primary_ip6?': type('number.integer | null'),
        status: type("'active' | 'planned' | 'offline'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchDcimVirtualDeviceContextsId: oc
    .route({ method: 'PATCH', path: '/dcim/virtual-device-contexts/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device?': type('number.integer | null'),
        'display?': type('string'),
        'identifier?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
          'Numeric identifier unique to the parent device',
        ),
        'interface_count?': type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'primary_ip?': type('string'),
        'primary_ip4?': type('number.integer | null'),
        'primary_ip6?': type('number.integer | null'),
        status: type("'active' | 'planned' | 'offline'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
      }),
    )
    .output(VirtualDeviceContextSchema),
  getExtrasConfigContexts: oc
    .route({ method: 'GET', path: '/extras/config-contexts/', tags: ['extras'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'is_active?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group?': type('string'),
        'site_group_id?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'location_id?': type('string'),
        'location?': type('string'),
        'device_type_id?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'platform_id?': type('string'),
        'platform?': type('string'),
        'cluster_type_id?': type('string'),
        'cluster_type?': type('string'),
        'cluster_group_id?': type('string'),
        'cluster_group?': type('string'),
        'cluster_id?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'tag_id?': type('string'),
        'tag?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'location_id__n?': type('string'),
        'location__n?': type('string'),
        'device_type_id__n?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'platform_id__n?': type('string'),
        'platform__n?': type('string'),
        'cluster_type_id__n?': type('string'),
        'cluster_type__n?': type('string'),
        'cluster_group_id__n?': type('string'),
        'cluster_group__n?': type('string'),
        'cluster_id__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'tag_id__n?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ConfigContextSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ConfigContextSchema),
  putExtrasConfigContextsId: oc
    .route({ method: 'PUT', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cluster_groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'cluster_types?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'clusters?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        data: type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_types?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'display?': type('string'),
        'is_active?': type('boolean'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'locations?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'platforms?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'regions?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'roles?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'site_groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'sites?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(type('string').and(/^[-\w]+$/))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'tenant_groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tenants?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'url?': type('string.url'),
        'weight?': type('number.integer >= 0 & number.integer <= 32767'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchExtrasConfigContextsId: oc
    .route({ method: 'PATCH', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cluster_groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'cluster_types?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'clusters?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        data: type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_types?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'display?': type('string'),
        'is_active?': type('boolean'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'locations?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'platforms?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'regions?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'roles?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'site_groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'sites?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(type('string').and(/^[-\w]+$/))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'tenant_groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tenants?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'url?': type('string.url'),
        'weight?': type('number.integer >= 0 & number.integer <= 32767'),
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
      type({
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'app_label?': type('string'),
        'model?': type('string'),
        'q?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ContentTypeSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ContentTypeSchema),
  getExtrasCustomFields: oc
    .route({ method: 'GET', path: '/extras/custom-fields/', tags: ['extras'] })
    .input(
      type({
        'id?': type('string'),
        'content_types?': type('string'),
        'name?': type('string'),
        'group_name?': type('string'),
        'required?': type('string'),
        'search_weight?': type('string'),
        'filter_logic?': type('string'),
        'ui_visibility?': type('string'),
        'weight?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
        'type?': type('string'),
        'content_type_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'content_types__n?': type('string'),
        'content_types__ic?': type('string'),
        'content_types__nic?': type('string'),
        'content_types__iew?': type('string'),
        'content_types__niew?': type('string'),
        'content_types__isw?': type('string'),
        'content_types__nisw?': type('string'),
        'content_types__ie?': type('string'),
        'content_types__nie?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'group_name__n?': type('string'),
        'group_name__ic?': type('string'),
        'group_name__nic?': type('string'),
        'group_name__iew?': type('string'),
        'group_name__niew?': type('string'),
        'group_name__isw?': type('string'),
        'group_name__nisw?': type('string'),
        'group_name__ie?': type('string'),
        'group_name__nie?': type('string'),
        'group_name__empty?': type('string'),
        'search_weight__n?': type('string'),
        'search_weight__lte?': type('string'),
        'search_weight__lt?': type('string'),
        'search_weight__gte?': type('string'),
        'search_weight__gt?': type('string'),
        'filter_logic__n?': type('string'),
        'ui_visibility__n?': type('string'),
        'weight__n?': type('string'),
        'weight__lte?': type('string'),
        'weight__lt?': type('string'),
        'weight__gte?': type('string'),
        'weight__gt?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'type__n?': type('string'),
        'content_type_id__n?': type('string'),
        'content_type_id__lte?': type('string'),
        'content_type_id__lt?': type('string'),
        'content_type_id__gte?': type('string'),
        'content_type_id__gt?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(CustomFieldSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomFieldSchema),
  putExtrasCustomFieldsId: oc
    .route({ method: 'PUT', path: '/extras/custom-fields/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'choices?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
          ).array(),
        )
          .or('null')
          .describe('Comma-separated list of available choices (for selection fields)'),
        content_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'data_type?': type('string'),
        'default?': type(type({}))
          .or('null')
          .describe(
            'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
          ),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'filter_logic?': type("'disabled' | 'loose' | 'exact'").describe(
          'Loose matches any instance of a given string; exact matches the entire field.',
        ),
        'group_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Custom fields within the same group will be displayed together'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            "Name of the field as displayed to users (if not provided, the field's name will be used)",
          ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .and(/^[a-z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Internal field name'),
        'object_type?': type('string'),
        'required?': type('boolean').describe(
          'If true, this field is required when creating new objects or editing an existing object.',
        ),
        'search_weight?': type('number.integer >= 0 & number.integer <= 32767').describe(
          'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
        ),
        'type?': type(
          "'text' | 'longtext' | 'integer' | 'decimal' | 'boolean' | 'date' | 'url' | 'json' | 'select' | 'multiselect' | 'object' | 'multiobject'",
        ).describe('The type of data this custom field holds'),
        'ui_visibility?': type("'read-write' | 'read-only' | 'hidden'").describe(
          'Specifies the visibility of custom field in the UI',
        ),
        'url?': type('string.url'),
        'validation_maximum?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Maximum allowed value (for numeric fields)'),
        'validation_minimum?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Minimum allowed value (for numeric fields)'),
        'validation_regex?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
          ),
        'weight?': type('number.integer >= 0 & number.integer <= 32767').describe(
          'Fields with higher weights appear lower in a form.',
        ),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchExtrasCustomFieldsId: oc
    .route({ method: 'PATCH', path: '/extras/custom-fields/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'choices?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
          ).array(),
        )
          .or('null')
          .describe('Comma-separated list of available choices (for selection fields)'),
        content_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'data_type?': type('string'),
        'default?': type(type({}))
          .or('null')
          .describe(
            'Default value for the field (must be a JSON value). Encapsulate strings with double quotes (e.g. "Foo").',
          ),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'filter_logic?': type("'disabled' | 'loose' | 'exact'").describe(
          'Loose matches any instance of a given string; exact matches the entire field.',
        ),
        'group_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Custom fields within the same group will be displayed together'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            "Name of the field as displayed to users (if not provided, the field's name will be used)",
          ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .and(/^[a-z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Internal field name'),
        'object_type?': type('string'),
        'required?': type('boolean').describe(
          'If true, this field is required when creating new objects or editing an existing object.',
        ),
        'search_weight?': type('number.integer >= 0 & number.integer <= 32767').describe(
          'Weighting for search. Lower values are considered more important. Fields with a search weight of zero will be ignored.',
        ),
        'type?': type(
          "'text' | 'longtext' | 'integer' | 'decimal' | 'boolean' | 'date' | 'url' | 'json' | 'select' | 'multiselect' | 'object' | 'multiobject'",
        ).describe('The type of data this custom field holds'),
        'ui_visibility?': type("'read-write' | 'read-only' | 'hidden'").describe(
          'Specifies the visibility of custom field in the UI',
        ),
        'url?': type('string.url'),
        'validation_maximum?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Maximum allowed value (for numeric fields)'),
        'validation_minimum?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Minimum allowed value (for numeric fields)'),
        'validation_regex?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'Regular expression to enforce on text field values. Use ^ and $ to force matching of entire string. For example, <code>^[A-Z]{3}$</code> will limit values to exactly three uppercase letters.',
          ),
        'weight?': type('number.integer >= 0 & number.integer <= 32767').describe(
          'Fields with higher weights appear lower in a form.',
        ),
      }),
    )
    .output(CustomFieldSchema),
  getExtrasCustomLinks: oc
    .route({ method: 'GET', path: '/extras/custom-links/', tags: ['extras'] })
    .input(
      type({
        'id?': type('string'),
        'content_types?': type('string'),
        'name?': type('string'),
        'enabled?': type('string'),
        'link_text?': type('string'),
        'link_url?': type('string'),
        'weight?': type('string'),
        'group_name?': type('string'),
        'new_window?': type('string'),
        'q?': type('string'),
        'content_type_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'content_types__n?': type('string'),
        'content_types__ic?': type('string'),
        'content_types__nic?': type('string'),
        'content_types__iew?': type('string'),
        'content_types__niew?': type('string'),
        'content_types__isw?': type('string'),
        'content_types__nisw?': type('string'),
        'content_types__ie?': type('string'),
        'content_types__nie?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'link_text__n?': type('string'),
        'link_text__ic?': type('string'),
        'link_text__nic?': type('string'),
        'link_text__iew?': type('string'),
        'link_text__niew?': type('string'),
        'link_text__isw?': type('string'),
        'link_text__nisw?': type('string'),
        'link_text__ie?': type('string'),
        'link_text__nie?': type('string'),
        'link_url__n?': type('string'),
        'link_url__ic?': type('string'),
        'link_url__nic?': type('string'),
        'link_url__iew?': type('string'),
        'link_url__niew?': type('string'),
        'link_url__isw?': type('string'),
        'link_url__nisw?': type('string'),
        'link_url__ie?': type('string'),
        'link_url__nie?': type('string'),
        'weight__n?': type('string'),
        'weight__lte?': type('string'),
        'weight__lt?': type('string'),
        'weight__gte?': type('string'),
        'weight__gt?': type('string'),
        'group_name__n?': type('string'),
        'group_name__ic?': type('string'),
        'group_name__nic?': type('string'),
        'group_name__iew?': type('string'),
        'group_name__niew?': type('string'),
        'group_name__isw?': type('string'),
        'group_name__nisw?': type('string'),
        'group_name__ie?': type('string'),
        'group_name__nie?': type('string'),
        'group_name__empty?': type('string'),
        'content_type_id__n?': type('string'),
        'content_type_id__lte?': type('string'),
        'content_type_id__lt?': type('string'),
        'content_type_id__gte?': type('string'),
        'content_type_id__gt?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(CustomLinkSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomLinkSchema),
  putExtrasCustomLinksId: oc
    .route({ method: 'PUT', path: '/extras/custom-links/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'button_class?': type(
          "'outline-dark' | 'blue' | 'indigo' | 'purple' | 'pink' | 'red' | 'orange' | 'yellow' | 'green' | 'teal' | 'cyan' | 'gray' | 'black' | 'white' | 'ghost-dark'",
        ).describe('The class of the first link in a group will be used for the dropdown button'),
        content_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'display?': type('string'),
        'enabled?': type('boolean'),
        'group_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Links with the same group will appear as a dropdown menu'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        link_text: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Jinja2 template code for link text'),
        link_url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Jinja2 template code for link URL'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'new_window?': type('boolean').describe('Force link to open in a new window'),
        'url?': type('string.url'),
        'weight?': type('number.integer >= 0 & number.integer <= 32767'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchExtrasCustomLinksId: oc
    .route({ method: 'PATCH', path: '/extras/custom-links/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'button_class?': type(
          "'outline-dark' | 'blue' | 'indigo' | 'purple' | 'pink' | 'red' | 'orange' | 'yellow' | 'green' | 'teal' | 'cyan' | 'gray' | 'black' | 'white' | 'ghost-dark'",
        ).describe('The class of the first link in a group will be used for the dropdown button'),
        content_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'display?': type('string'),
        'enabled?': type('boolean'),
        'group_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Links with the same group will appear as a dropdown menu'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        link_text: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Jinja2 template code for link text'),
        link_url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Jinja2 template code for link URL'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'new_window?': type('boolean').describe('Force link to open in a new window'),
        'url?': type('string.url'),
        'weight?': type('number.integer >= 0 & number.integer <= 32767'),
      }),
    )
    .output(CustomLinkSchema),
  getExtrasExportTemplates: oc
    .route({ method: 'GET', path: '/extras/export-templates/', tags: ['extras'] })
    .input(
      type({
        'id?': type('string'),
        'content_types?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
        'content_type_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'content_types__n?': type('string'),
        'content_types__ic?': type('string'),
        'content_types__nic?': type('string'),
        'content_types__iew?': type('string'),
        'content_types__niew?': type('string'),
        'content_types__isw?': type('string'),
        'content_types__nisw?': type('string'),
        'content_types__ie?': type('string'),
        'content_types__nie?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'content_type_id__n?': type('string'),
        'content_type_id__lte?': type('string'),
        'content_type_id__lt?': type('string'),
        'content_type_id__gte?': type('string'),
        'content_type_id__gt?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ExportTemplateSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExportTemplateSchema),
  putExtrasExportTemplatesId: oc
    .route({ method: 'PUT', path: '/extras/export-templates/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'as_attachment?': type('boolean').describe('Download file as attachment'),
        content_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'file_extension?': type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe('Extension to append to the rendered filename'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'mime_type?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Defaults to <code>text/plain</code>'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        template_code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchExtrasExportTemplatesId: oc
    .route({ method: 'PATCH', path: '/extras/export-templates/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'as_attachment?': type('boolean').describe('Download file as attachment'),
        content_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'file_extension?': type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe('Extension to append to the rendered filename'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'mime_type?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Defaults to <code>text/plain</code>'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        template_code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Jinja2 template code. The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          ),
        'url?': type('string.url'),
      }),
    )
    .output(ExportTemplateSchema),
  getExtrasImageAttachments: oc
    .route({ method: 'GET', path: '/extras/image-attachments/', tags: ['extras'] })
    .input(
      type({
        'id?': type('string'),
        'content_type_id?': type('string'),
        'object_id?': type('string'),
        'name?': type('string'),
        'q?': type('string'),
        'created?': type('string'),
        'content_type?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'content_type_id__n?': type('string'),
        'object_id__n?': type('string'),
        'object_id__lte?': type('string'),
        'object_id__lt?': type('string'),
        'object_id__gte?': type('string'),
        'object_id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'content_type__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ImageAttachmentSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ImageAttachmentSchema),
  putExtrasImageAttachmentsId: oc
    .route({ method: 'PUT', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        content_type: type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'display?': type('string'),
        'image?': type('string.url'),
        image_height: type('number.integer >= 0 & number.integer <= 32767'),
        image_width: type('number.integer >= 0 & number.integer <= 32767'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'parent?': type({}),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchExtrasImageAttachmentsId: oc
    .route({ method: 'PATCH', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        content_type: type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'display?': type('string'),
        'image?': type('string.url'),
        image_height: type('number.integer >= 0 & number.integer <= 32767'),
        image_width: type('number.integer >= 0 & number.integer <= 32767'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'parent?': type({}),
        'url?': type('string.url'),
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
      type({
        'id?': type('string'),
        'interval?': type('string'),
        'status?': type('string'),
        'user?': type('string'),
        'obj_type?': type('string'),
        'name?': type('string'),
        'q?': type('string'),
        'created?': type('string'),
        'created__before?': type('string'),
        'created__after?': type('string'),
        'scheduled?': type('string'),
        'scheduled__before?': type('string'),
        'scheduled__after?': type('string'),
        'started?': type('string'),
        'started__before?': type('string'),
        'started__after?': type('string'),
        'completed?': type('string'),
        'completed__before?': type('string'),
        'completed__after?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'interval__n?': type('string'),
        'interval__lte?': type('string'),
        'interval__lt?': type('string'),
        'interval__gte?': type('string'),
        'interval__gt?': type('string'),
        'status__n?': type('string'),
        'user__n?': type('string'),
        'obj_type__n?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(JobResultSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(JobResultSchema),
  getExtrasJournalEntries: oc
    .route({ method: 'GET', path: '/extras/journal-entries/', tags: ['extras'] })
    .input(
      type({
        'id?': type('string'),
        'assigned_object_type_id?': type('string'),
        'assigned_object_id?': type('string'),
        'created?': type('string'),
        'kind?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'assigned_object_type?': type('string'),
        'created_by_id?': type('string'),
        'created_by?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'assigned_object_type_id__n?': type('string'),
        'assigned_object_id__n?': type('string'),
        'assigned_object_id__lte?': type('string'),
        'assigned_object_id__lt?': type('string'),
        'assigned_object_id__gte?': type('string'),
        'assigned_object_id__gt?': type('string'),
        'kind__n?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'assigned_object_type__n?': type('string'),
        'created_by_id__n?': type('string'),
        'created_by__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(JournalEntrySchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(JournalEntrySchema),
  putExtrasJournalEntriesId: oc
    .route({ method: 'PUT', path: '/extras/journal-entries/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'assigned_object?': type({}),
        assigned_object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
        assigned_object_type: type('string'),
        comments: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'created_by?': type('number.integer | null'),
        'custom_fields?': type({}),
        'display?': type('string'),
        'kind?': type("'info' | 'success' | 'warning' | 'danger'"),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchExtrasJournalEntriesId: oc
    .route({ method: 'PATCH', path: '/extras/journal-entries/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'assigned_object?': type({}),
        assigned_object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
        assigned_object_type: type('string'),
        comments: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'created_by?': type('number.integer | null'),
        'custom_fields?': type({}),
        'display?': type('string'),
        'kind?': type("'info' | 'success' | 'warning' | 'danger'"),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        'id?': type('string'),
        'user?': type('string'),
        'user_name?': type('string'),
        'request_id?': type('string'),
        'action?': type('string'),
        'changed_object_type_id?': type('string'),
        'changed_object_id?': type('string'),
        'object_repr?': type('string'),
        'q?': type('string'),
        'time?': type('string'),
        'changed_object_type?': type('string'),
        'user_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'user__n?': type('string'),
        'user_name__n?': type('string'),
        'user_name__ic?': type('string'),
        'user_name__nic?': type('string'),
        'user_name__iew?': type('string'),
        'user_name__niew?': type('string'),
        'user_name__isw?': type('string'),
        'user_name__nisw?': type('string'),
        'user_name__ie?': type('string'),
        'user_name__nie?': type('string'),
        'user_name__empty?': type('string'),
        'action__n?': type('string'),
        'changed_object_type_id__n?': type('string'),
        'changed_object_id__n?': type('string'),
        'changed_object_id__lte?': type('string'),
        'changed_object_id__lt?': type('string'),
        'changed_object_id__gte?': type('string'),
        'changed_object_id__gt?': type('string'),
        'object_repr__n?': type('string'),
        'object_repr__ic?': type('string'),
        'object_repr__nic?': type('string'),
        'object_repr__iew?': type('string'),
        'object_repr__niew?': type('string'),
        'object_repr__isw?': type('string'),
        'object_repr__nisw?': type('string'),
        'object_repr__ie?': type('string'),
        'object_repr__nie?': type('string'),
        'object_repr__empty?': type('string'),
        'changed_object_type__n?': type('string'),
        'user_id__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ObjectChangeSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ id: type('string') })),
  postExtrasReportsIdRun: oc
    .route({
      method: 'POST',
      path: '/extras/reports/{id}/run/',
      tags: ['extras'],
      description:
        'Run a Report identified as "<module>.<script>" and return the pending JobResult as the result',
      successStatus: 201,
    })
    .input(type({ id: type('string') })),
  getExtrasSavedFilters: oc
    .route({ method: 'GET', path: '/extras/saved-filters/', tags: ['extras'] })
    .input(
      type({
        'id?': type('string'),
        'content_types?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'enabled?': type('string'),
        'shared?': type('string'),
        'weight?': type('string'),
        'q?': type('string'),
        'content_type_id?': type('string'),
        'user_id?': type('string'),
        'user?': type('string'),
        'usable?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'content_types__n?': type('string'),
        'content_types__ic?': type('string'),
        'content_types__nic?': type('string'),
        'content_types__iew?': type('string'),
        'content_types__niew?': type('string'),
        'content_types__isw?': type('string'),
        'content_types__nisw?': type('string'),
        'content_types__ie?': type('string'),
        'content_types__nie?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'weight__n?': type('string'),
        'weight__lte?': type('string'),
        'weight__lt?': type('string'),
        'weight__gte?': type('string'),
        'weight__gt?': type('string'),
        'content_type_id__n?': type('string'),
        'content_type_id__lte?': type('string'),
        'content_type_id__lt?': type('string'),
        'content_type_id__gte?': type('string'),
        'content_type_id__gt?': type('string'),
        'user_id__n?': type('string'),
        'user__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(SavedFilterSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SavedFilterSchema),
  putExtrasSavedFiltersId: oc
    .route({ method: 'PUT', path: '/extras/saved-filters/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        content_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'enabled?': type('boolean'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        parameters: type({}),
        'shared?': type('boolean'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'url?': type('string.url'),
        'user?': type('number.integer | null'),
        'weight?': type('number.integer >= 0 & number.integer <= 32767'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchExtrasSavedFiltersId: oc
    .route({ method: 'PATCH', path: '/extras/saved-filters/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        content_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'enabled?': type('boolean'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        parameters: type({}),
        'shared?': type('boolean'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'url?': type('string.url'),
        'user?': type('number.integer | null'),
        'weight?': type('number.integer >= 0 & number.integer <= 32767'),
      }),
    )
    .output(SavedFilterSchema),
  getExtrasScripts: oc.route({ method: 'GET', path: '/extras/scripts/', tags: ['extras'] }),
  getExtrasScriptsId: oc
    .route({ method: 'GET', path: '/extras/scripts/{id}/', tags: ['extras'] })
    .input(type({ id: type('string') })),
  getExtrasTags: oc
    .route({ method: 'GET', path: '/extras/tags/', tags: ['extras'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'color?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'content_type?': type('string'),
        'content_type_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'color__n?': type('string'),
        'color__ic?': type('string'),
        'color__nic?': type('string'),
        'color__iew?': type('string'),
        'color__niew?': type('string'),
        'color__isw?': type('string'),
        'color__nisw?': type('string'),
        'color__ie?': type('string'),
        'color__nie?': type('string'),
        'color__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(TagSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TagSchema),
  putExtrasTagsId: oc
    .route({ method: 'PUT', path: '/extras/tags/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tagged_items?': type('number.integer'),
        'url?': type('string.url'),
      }),
    )
    .output(TagSchema),
  deleteExtrasTagsId: oc
    .route({ method: 'DELETE', path: '/extras/tags/{id}/', tags: ['extras'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchExtrasTagsId: oc
    .route({ method: 'PATCH', path: '/extras/tags/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tagged_items?': type('number.integer'),
        'url?': type('string.url'),
      }),
    )
    .output(TagSchema),
  getExtrasWebhooks: oc
    .route({ method: 'GET', path: '/extras/webhooks/', tags: ['extras'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type_create?': type('string'),
        'type_update?': type('string'),
        'type_delete?': type('string'),
        'payload_url?': type('string'),
        'enabled?': type('string'),
        'http_method?': type('string'),
        'http_content_type?': type('string'),
        'secret?': type('string'),
        'ssl_verification?': type('string'),
        'ca_file_path?': type('string'),
        'q?': type('string'),
        'content_type_id?': type('string'),
        'content_types?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'payload_url__n?': type('string'),
        'payload_url__ic?': type('string'),
        'payload_url__nic?': type('string'),
        'payload_url__iew?': type('string'),
        'payload_url__niew?': type('string'),
        'payload_url__isw?': type('string'),
        'payload_url__nisw?': type('string'),
        'payload_url__ie?': type('string'),
        'payload_url__nie?': type('string'),
        'payload_url__empty?': type('string'),
        'http_method__n?': type('string'),
        'http_content_type__n?': type('string'),
        'http_content_type__ic?': type('string'),
        'http_content_type__nic?': type('string'),
        'http_content_type__iew?': type('string'),
        'http_content_type__niew?': type('string'),
        'http_content_type__isw?': type('string'),
        'http_content_type__nisw?': type('string'),
        'http_content_type__ie?': type('string'),
        'http_content_type__nie?': type('string'),
        'http_content_type__empty?': type('string'),
        'secret__n?': type('string'),
        'secret__ic?': type('string'),
        'secret__nic?': type('string'),
        'secret__iew?': type('string'),
        'secret__niew?': type('string'),
        'secret__isw?': type('string'),
        'secret__nisw?': type('string'),
        'secret__ie?': type('string'),
        'secret__nie?': type('string'),
        'secret__empty?': type('string'),
        'ca_file_path__n?': type('string'),
        'ca_file_path__ic?': type('string'),
        'ca_file_path__nic?': type('string'),
        'ca_file_path__iew?': type('string'),
        'ca_file_path__niew?': type('string'),
        'ca_file_path__isw?': type('string'),
        'ca_file_path__nisw?': type('string'),
        'ca_file_path__ie?': type('string'),
        'ca_file_path__nie?': type('string'),
        'ca_file_path__empty?': type('string'),
        'content_type_id__n?': type('string'),
        'content_type_id__lte?': type('string'),
        'content_type_id__lt?': type('string'),
        'content_type_id__gte?': type('string'),
        'content_type_id__gt?': type('string'),
        'content_types__n?': type('string'),
        'content_types__ic?': type('string'),
        'content_types__nic?': type('string'),
        'content_types__iew?': type('string'),
        'content_types__niew?': type('string'),
        'content_types__isw?': type('string'),
        'content_types__nisw?': type('string'),
        'content_types__ie?': type('string'),
        'content_types__nie?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(WebhookSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WebhookSchema),
  putExtrasWebhooksId: oc
    .route({ method: 'PUT', path: '/extras/webhooks/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'additional_headers?': type('string').describe(
          'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
        ),
        'body_template?': type('string').describe(
          'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
        ),
        'ca_file_path?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        )
          .or('null')
          .describe(
            'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
          ),
        'conditions?': type(type({}))
          .or('null')
          .describe('A set of conditions which determine whether the webhook will be generated.'),
        content_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'display?': type('string'),
        'enabled?': type('boolean'),
        'http_content_type?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
          ),
        'http_method?': type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'"),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        payload_url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
          ),
        'secret?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
          ),
        'ssl_verification?': type('boolean').describe(
          'Enable SSL certificate verification. Disable with caution!',
        ),
        'type_create?': type('boolean').describe(
          'Call this webhook when a matching object is created.',
        ),
        'type_delete?': type('boolean').describe(
          'Call this webhook when a matching object is deleted.',
        ),
        'type_update?': type('boolean').describe(
          'Call this webhook when a matching object is updated.',
        ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchExtrasWebhooksId: oc
    .route({ method: 'PATCH', path: '/extras/webhooks/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'additional_headers?': type('string').describe(
          'User-supplied HTTP headers to be sent with the request in addition to the HTTP content type. Headers should be defined in the format <code>Name: Value</code>. Jinja2 template processing is supported with the same context as the request body (below).',
        ),
        'body_template?': type('string').describe(
          'Jinja2 template for a custom request body. If blank, a JSON object representing the change will be included. Available context data includes: <code>event</code>, <code>model</code>, <code>timestamp</code>, <code>username</code>, <code>request_id</code>, and <code>data</code>.',
        ),
        'ca_file_path?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        )
          .or('null')
          .describe(
            'The specific CA certificate file to use for SSL verification. Leave blank to use the system defaults.',
          ),
        'conditions?': type(type({}))
          .or('null')
          .describe('A set of conditions which determine whether the webhook will be generated.'),
        content_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'display?': type('string'),
        'enabled?': type('boolean'),
        'http_content_type?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'The complete list of official content types is available <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">here</a>.',
          ),
        'http_method?': type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'"),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        payload_url: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'This URL will be called using the HTTP method defined when the webhook is called. Jinja2 template processing is supported with the same context as the request body.',
          ),
        'secret?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "When provided, the request will include a 'X-Hook-Signature' header containing a HMAC hex digest of the payload body using the secret as the key. The secret is not transmitted in the request.",
          ),
        'ssl_verification?': type('boolean').describe(
          'Enable SSL certificate verification. Disable with caution!',
        ),
        'type_create?': type('boolean').describe(
          'Call this webhook when a matching object is created.',
        ),
        'type_delete?': type('boolean').describe(
          'Call this webhook when a matching object is deleted.',
        ),
        'type_update?': type('boolean').describe(
          'Call this webhook when a matching object is updated.',
        ),
        'url?': type('string.url'),
      }),
    )
    .output(WebhookSchema),
  getIpamAggregates: oc
    .route({ method: 'GET', path: '/ipam/aggregates/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'date_added?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'family?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'prefix?': type('string'),
        'rir_id?': type('string'),
        'rir?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'date_added__n?': type('string'),
        'date_added__lte?': type('string'),
        'date_added__lt?': type('string'),
        'date_added__gte?': type('string'),
        'date_added__gt?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'rir_id__n?': type('string'),
        'rir__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(AggregateSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AggregateSchema),
  putIpamAggregatesId: oc
    .route({ method: 'PUT', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'date_added?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'family?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        prefix: type('string'),
        rir: type('number.integer'),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
      }),
    )
    .output(AggregateSchema),
  deleteIpamAggregatesId: oc
    .route({ method: 'DELETE', path: '/ipam/aggregates/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamAggregatesId: oc
    .route({ method: 'PATCH', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'date_added?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'family?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        prefix: type('string'),
        rir: type('number.integer'),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
      }),
    )
    .output(AggregateSchema),
  getIpamAsns: oc
    .route({ method: 'GET', path: '/ipam/asns/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'asn?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'rir_id?': type('string'),
        'rir?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'asn__n?': type('string'),
        'asn__lte?': type('string'),
        'asn__lt?': type('string'),
        'asn__gte?': type('string'),
        'asn__gt?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'rir_id__n?': type('string'),
        'rir__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ASNSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ASNSchema),
  putIpamAsnsId: oc
    .route({ method: 'PUT', path: '/ipam/asns/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        asn: type('number.integer >= 1 & number.integer <= 4294967295').describe(
          '32-bit autonomous system number',
        ),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'provider_count?': type('number.integer'),
        rir: type('number.integer'),
        'site_count?': type('number.integer'),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
      }),
    )
    .output(ASNSchema),
  deleteIpamAsnsId: oc
    .route({ method: 'DELETE', path: '/ipam/asns/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamAsnsId: oc
    .route({ method: 'PATCH', path: '/ipam/asns/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        asn: type('number.integer >= 1 & number.integer <= 4294967295').describe(
          '32-bit autonomous system number',
        ),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'provider_count?': type('number.integer'),
        rir: type('number.integer'),
        'site_count?': type('number.integer'),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
      }),
    )
    .output(ASNSchema),
  getIpamFhrpGroupAssignments: oc
    .route({ method: 'GET', path: '/ipam/fhrp-group-assignments/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'group_id?': type('string'),
        'interface_type?': type('string'),
        'interface_id?': type('string'),
        'priority?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'device?': type('string'),
        'device_id?': type('string'),
        'virtual_machine?': type('string'),
        'virtual_machine_id?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'group_id__n?': type('string'),
        'interface_type__n?': type('string'),
        'interface_id__n?': type('string'),
        'interface_id__lte?': type('string'),
        'interface_id__lt?': type('string'),
        'interface_id__gte?': type('string'),
        'interface_id__gt?': type('string'),
        'priority__n?': type('string'),
        'priority__lte?': type('string'),
        'priority__lt?': type('string'),
        'priority__gte?': type('string'),
        'priority__gt?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(FHRPGroupAssignmentSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(FHRPGroupAssignmentSchema),
  putIpamFhrpGroupAssignmentsId: oc
    .route({ method: 'PUT', path: '/ipam/fhrp-group-assignments/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'display?': type('string'),
        group: type('number.integer'),
        'interface?': type({}),
        interface_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
        interface_type: type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        priority: type('number.integer >= 0 & number.integer <= 255'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamFhrpGroupAssignmentsId: oc
    .route({ method: 'PATCH', path: '/ipam/fhrp-group-assignments/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'display?': type('string'),
        group: type('number.integer'),
        'interface?': type({}),
        interface_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
        interface_type: type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        priority: type('number.integer >= 0 & number.integer <= 255'),
        'url?': type('string.url'),
      }),
    )
    .output(FHRPGroupAssignmentSchema),
  getIpamFhrpGroups: oc
    .route({ method: 'GET', path: '/ipam/fhrp-groups/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'group_id?': type('string'),
        'name?': type('string'),
        'auth_key?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'protocol?': type('string'),
        'auth_type?': type('string'),
        'related_ip?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'group_id__n?': type('string'),
        'group_id__lte?': type('string'),
        'group_id__lt?': type('string'),
        'group_id__gte?': type('string'),
        'group_id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'auth_key__n?': type('string'),
        'auth_key__ic?': type('string'),
        'auth_key__nic?': type('string'),
        'auth_key__iew?': type('string'),
        'auth_key__niew?': type('string'),
        'auth_key__isw?': type('string'),
        'auth_key__nisw?': type('string'),
        'auth_key__ie?': type('string'),
        'auth_key__nie?': type('string'),
        'auth_key__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'protocol__n?': type('string'),
        'auth_type__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(FHRPGroupSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(FHRPGroupSchema),
  putIpamFhrpGroupsId: oc
    .route({ method: 'PUT', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'auth_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'auth_type?': type("'plaintext' | 'md5'"),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        group_id: type('number.integer >= 0 & number.integer <= 32767'),
        'ip_addresses?': type(NestedIPAddressSchema).array(),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        protocol: type("'vrrp2' | 'vrrp3' | 'carp' | 'clusterxl' | 'hsrp' | 'glbp' | 'other'"),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamFhrpGroupsId: oc
    .route({ method: 'PATCH', path: '/ipam/fhrp-groups/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'auth_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'auth_type?': type("'plaintext' | 'md5'"),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        group_id: type('number.integer >= 0 & number.integer <= 32767'),
        'ip_addresses?': type(NestedIPAddressSchema).array(),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        protocol: type("'vrrp2' | 'vrrp3' | 'carp' | 'clusterxl' | 'hsrp' | 'glbp' | 'other'"),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(FHRPGroupSchema),
  getIpamIpAddresses: oc
    .route({ method: 'GET', path: '/ipam/ip-addresses/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'dns_name?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'family?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'parent?': type('string'),
        'address?': type('string'),
        'mask_length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vrf_id?': type('string'),
        'vrf?': type('string'),
        'present_in_vrf_id?': type('string'),
        'present_in_vrf?': type('string'),
        'device?': type('string'),
        'device_id?': type('string'),
        'virtual_machine?': type('string'),
        'virtual_machine_id?': type('string'),
        'interface?': type('string'),
        'interface_id?': type('string'),
        'vminterface?': type('string'),
        'vminterface_id?': type('string'),
        'fhrpgroup_id?': type('string'),
        'assigned_to_interface?': type('string'),
        'status?': type('string'),
        'role?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'dns_name__n?': type('string'),
        'dns_name__ic?': type('string'),
        'dns_name__nic?': type('string'),
        'dns_name__iew?': type('string'),
        'dns_name__niew?': type('string'),
        'dns_name__isw?': type('string'),
        'dns_name__nisw?': type('string'),
        'dns_name__ie?': type('string'),
        'dns_name__nie?': type('string'),
        'dns_name__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'vrf_id__n?': type('string'),
        'vrf__n?': type('string'),
        'interface__n?': type('string'),
        'interface_id__n?': type('string'),
        'vminterface__n?': type('string'),
        'vminterface_id__n?': type('string'),
        'fhrpgroup_id__n?': type('string'),
        'status__n?': type('string'),
        'role__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(IPAddressSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(IPAddressSchema),
  putIpamIpAddressesId: oc
    .route({ method: 'PUT', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        address: type('string').describe('IPv4 or IPv6 address (with mask)'),
        'assigned_object?': type({}),
        'assigned_object_id?': type(
          'number.integer >= 0 & number.integer <= 9223372036854776000 | null',
        ),
        'assigned_object_type?': type('string | null'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'dns_name?': type('string')
          .and(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Hostname or FQDN (not case-sensitive)'),
        'family?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'nat_inside?': type('number.integer | null').describe(
          'The IP for which this address is the "outside" IP',
        ),
        'nat_outside?': type(NestedIPAddressSchema).array(),
        'role?': type(
          "'loopback' | 'secondary' | 'anycast' | 'vip' | 'vrrp' | 'hsrp' | 'glbp' | 'carp'",
        ).describe('The functional role of this IP'),
        'status?': type("'active' | 'reserved' | 'deprecated' | 'dhcp' | 'slaac'").describe(
          'The operational status of this IP',
        ),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        'vrf?': type('number.integer | null'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamIpAddressesId: oc
    .route({ method: 'PATCH', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        address: type('string').describe('IPv4 or IPv6 address (with mask)'),
        'assigned_object?': type({}),
        'assigned_object_id?': type(
          'number.integer >= 0 & number.integer <= 9223372036854776000 | null',
        ),
        'assigned_object_type?': type('string | null'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'dns_name?': type('string')
          .and(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Hostname or FQDN (not case-sensitive)'),
        'family?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'nat_inside?': type('number.integer | null').describe(
          'The IP for which this address is the "outside" IP',
        ),
        'nat_outside?': type(NestedIPAddressSchema).array(),
        'role?': type(
          "'loopback' | 'secondary' | 'anycast' | 'vip' | 'vrrp' | 'hsrp' | 'glbp' | 'carp'",
        ).describe('The functional role of this IP'),
        'status?': type("'active' | 'reserved' | 'deprecated' | 'dhcp' | 'slaac'").describe(
          'The operational status of this IP',
        ),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        'vrf?': type('number.integer | null'),
      }),
    )
    .output(IPAddressSchema),
  getIpamIpRanges: oc
    .route({ method: 'GET', path: '/ipam/ip-ranges/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'description?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'family?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'start_address?': type('string'),
        'end_address?': type('string'),
        'contains?': type('string'),
        'vrf_id?': type('string'),
        'vrf?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'status?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'vrf_id__n?': type('string'),
        'vrf__n?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'status__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(IPRangeSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(IPRangeSchema),
  putIpamIpRangesId: oc
    .route({ method: 'PUT', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'children?': type('number.integer'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        end_address: type('string').describe('IPv4 or IPv6 address (with mask)'),
        'family?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'role?': type('number.integer | null').describe('The primary function of this range'),
        'size?': type('number.integer'),
        start_address: type('string').describe('IPv4 or IPv6 address (with mask)'),
        'status?': type("'active' | 'reserved' | 'deprecated'").describe(
          'Operational status of this range',
        ),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        'vrf?': type('number.integer | null'),
      }),
    )
    .output(IPRangeSchema),
  deleteIpamIpRangesId: oc
    .route({ method: 'DELETE', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamIpRangesId: oc
    .route({ method: 'PATCH', path: '/ipam/ip-ranges/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'children?': type('number.integer'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        end_address: type('string').describe('IPv4 or IPv6 address (with mask)'),
        'family?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'role?': type('number.integer | null').describe('The primary function of this range'),
        'size?': type('number.integer'),
        start_address: type('string').describe('IPv4 or IPv6 address (with mask)'),
        'status?': type("'active' | 'reserved' | 'deprecated'").describe(
          'Operational status of this range',
        ),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        'vrf?': type('number.integer | null'),
      }),
    )
    .output(IPRangeSchema),
  getIpamIpRangesIdAvailableIps: oc
    .route({ method: 'GET', path: '/ipam/ip-ranges/{id}/available-ips/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(AvailableIPSchema).array()),
  postIpamIpRangesIdAvailableIps: oc
    .route({
      method: 'POST',
      path: '/ipam/ip-ranges/{id}/available-ips/',
      tags: ['ipam'],
      successStatus: 201,
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'address?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'family?': type('number.integer'),
      }),
    )
    .output(type(IPAddressSchema).array()),
  getIpamL2vpnTerminations: oc
    .route({ method: 'GET', path: '/ipam/l2vpn-terminations/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'assigned_object_type_id?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'l2vpn_id?': type('string'),
        'l2vpn?': type('string'),
        'region?': type('string'),
        'region_id?': type('string'),
        'site?': type('string'),
        'site_id?': type('string'),
        'device?': type('string'),
        'device_id?': type('string'),
        'virtual_machine?': type('string'),
        'virtual_machine_id?': type('string'),
        'interface?': type('string'),
        'interface_id?': type('string'),
        'vminterface?': type('string'),
        'vminterface_id?': type('string'),
        'vlan?': type('string'),
        'vlan_vid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_id?': type('string'),
        'assigned_object_type?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'assigned_object_type_id__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'l2vpn_id__n?': type('string'),
        'l2vpn__n?': type('string'),
        'device__n?': type('string'),
        'device_id__n?': type('string'),
        'virtual_machine__n?': type('string'),
        'virtual_machine_id__n?': type('string'),
        'interface__n?': type('string'),
        'interface_id__n?': type('string'),
        'vminterface__n?': type('string'),
        'vminterface_id__n?': type('string'),
        'vlan__n?': type('string'),
        'vlan_vid__n?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_id__n?': type('string'),
        'assigned_object_type__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(L2VPNTerminationSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(L2VPNTerminationSchema),
  putIpamL2vpnTerminationsId: oc
    .route({ method: 'PUT', path: '/ipam/l2vpn-terminations/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'assigned_object?': type({}),
        assigned_object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
        assigned_object_type: type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'display?': type('string'),
        l2vpn: type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamL2vpnTerminationsId: oc
    .route({ method: 'PATCH', path: '/ipam/l2vpn-terminations/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'assigned_object?': type({}),
        assigned_object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
        assigned_object_type: type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'display?': type('string'),
        l2vpn: type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(L2VPNTerminationSchema),
  getIpamL2vpns: oc
    .route({ method: 'GET', path: '/ipam/l2vpns/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'identifier?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'type?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'import_target_id?': type('string'),
        'import_target?': type('string'),
        'export_target_id?': type('string'),
        'export_target?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'identifier__n?': type('string'),
        'identifier__lte?': type('string'),
        'identifier__lt?': type('string'),
        'identifier__gte?': type('string'),
        'identifier__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'type__n?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'import_target_id__n?': type('string'),
        'import_target__n?': type('string'),
        'export_target_id__n?': type('string'),
        'export_target__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(L2VPNSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(L2VPNSchema),
  putIpamL2vpnsId: oc
    .route({ method: 'PUT', path: '/ipam/l2vpns/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'export_targets?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'identifier?': type(
          'number.integer >= -9223372036854776000 & number.integer <= 9223372036854776000 | null',
        ),
        'import_targets?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        type: type(
          "'vpws' | 'vpls' | 'vxlan' | 'vxlan-evpn' | 'mpls-evpn' | 'pbb-evpn' | 'epl' | 'evpl' | 'ep-lan' | 'evp-lan' | 'ep-tree' | 'evp-tree'",
        ),
        'url?': type('string.url'),
      }),
    )
    .output(L2VPNSchema),
  deleteIpamL2vpnsId: oc
    .route({ method: 'DELETE', path: '/ipam/l2vpns/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamL2vpnsId: oc
    .route({ method: 'PATCH', path: '/ipam/l2vpns/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'export_targets?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'identifier?': type(
          'number.integer >= -9223372036854776000 & number.integer <= 9223372036854776000 | null',
        ),
        'import_targets?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        type: type(
          "'vpws' | 'vpls' | 'vxlan' | 'vxlan-evpn' | 'mpls-evpn' | 'pbb-evpn' | 'epl' | 'evpl' | 'ep-lan' | 'evp-lan' | 'ep-tree' | 'evp-tree'",
        ),
        'url?': type('string.url'),
      }),
    )
    .output(L2VPNSchema),
  getIpamPrefixes: oc
    .route({ method: 'GET', path: '/ipam/prefixes/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'is_pool?': type('string'),
        'mark_utilized?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'family?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'prefix?': type('string'),
        'within?': type('string'),
        'within_include?': type('string'),
        'contains?': type('string'),
        'depth?': type('string'),
        'children?': type('string'),
        'mask_length?': type('string'),
        'mask_length__gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'mask_length__lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vrf_id?': type('string'),
        'vrf?': type('string'),
        'present_in_vrf_id?': type('string'),
        'present_in_vrf?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'vlan_id?': type('string'),
        'vlan_vid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'role_id?': type('string'),
        'role?': type('string'),
        'status?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'depth__n?': type('string'),
        'depth__lte?': type('string'),
        'depth__lt?': type('string'),
        'depth__gte?': type('string'),
        'depth__gt?': type('string'),
        'children__n?': type('string'),
        'children__lte?': type('string'),
        'children__lt?': type('string'),
        'children__gte?': type('string'),
        'children__gt?': type('string'),
        'vrf_id__n?': type('string'),
        'vrf__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'vlan_id__n?': type('string'),
        'vlan_vid__n?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__lte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__lt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__gte?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vlan_vid__gt?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'status__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PrefixSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PrefixSchema),
  putIpamPrefixesId: oc
    .route({ method: 'PUT', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'children?': type('number.integer'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'family?': type('string'),
        'is_pool?': type('boolean').describe(
          'All IP addresses within this prefix are considered usable',
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'mark_utilized?': type('boolean').describe('Treat as 100% utilized'),
        prefix: type('string').describe('IPv4 or IPv6 network with mask'),
        'role?': type('number.integer | null').describe('The primary function of this prefix'),
        'site?': type('number.integer | null'),
        'status?': type("'container' | 'active' | 'reserved' | 'deprecated'").describe(
          'Operational status of this prefix',
        ),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        'vlan?': type('number.integer | null'),
        'vrf?': type('number.integer | null'),
      }),
    )
    .output(PrefixSchema),
  deleteIpamPrefixesId: oc
    .route({ method: 'DELETE', path: '/ipam/prefixes/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamPrefixesId: oc
    .route({ method: 'PATCH', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'children?': type('number.integer'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'family?': type('string'),
        'is_pool?': type('boolean').describe(
          'All IP addresses within this prefix are considered usable',
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'mark_utilized?': type('boolean').describe('Treat as 100% utilized'),
        prefix: type('string').describe('IPv4 or IPv6 network with mask'),
        'role?': type('number.integer | null').describe('The primary function of this prefix'),
        'site?': type('number.integer | null'),
        'status?': type("'container' | 'active' | 'reserved' | 'deprecated'").describe(
          'Operational status of this prefix',
        ),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        'vlan?': type('number.integer | null'),
        'vrf?': type('number.integer | null'),
      }),
    )
    .output(PrefixSchema),
  getIpamPrefixesIdAvailableIps: oc
    .route({ method: 'GET', path: '/ipam/prefixes/{id}/available-ips/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(AvailableIPSchema).array()),
  postIpamPrefixesIdAvailableIps: oc
    .route({
      method: 'POST',
      path: '/ipam/prefixes/{id}/available-ips/',
      tags: ['ipam'],
      successStatus: 201,
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'address?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'family?': type('number.integer'),
      }),
    )
    .output(type(IPAddressSchema).array()),
  getIpamPrefixesIdAvailablePrefixes: oc
    .route({ method: 'GET', path: '/ipam/prefixes/{id}/available-prefixes/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(AvailablePrefixSchema).array()),
  postIpamPrefixesIdAvailablePrefixes: oc
    .route({
      method: 'POST',
      path: '/ipam/prefixes/{id}/available-prefixes/',
      tags: ['ipam'],
      successStatus: 201,
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        prefix_length: type('number.integer'),
      }),
    )
    .output(type(PrefixSchema).array()),
  getIpamRirs: oc
    .route({ method: 'GET', path: '/ipam/rirs/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'is_private?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(RIRSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RIRSchema),
  putIpamRirsId: oc
    .route({ method: 'PUT', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'aggregate_count?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'is_private?': type('boolean').describe(
          'IP space managed by this RIR is considered private',
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(RIRSchema),
  deleteIpamRirsId: oc
    .route({ method: 'DELETE', path: '/ipam/rirs/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamRirsId: oc
    .route({ method: 'PATCH', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'aggregate_count?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'is_private?': type('boolean').describe(
          'IP space managed by this RIR is considered private',
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(RIRSchema),
  getIpamRoles: oc
    .route({ method: 'GET', path: '/ipam/roles/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(RoleSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RoleSchema),
  putIpamRolesId: oc
    .route({ method: 'PUT', path: '/ipam/roles/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'prefix_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'vlan_count?': type('number.integer'),
        'weight?': type('number.integer >= 0 & number.integer <= 32767'),
      }),
    )
    .output(RoleSchema),
  deleteIpamRolesId: oc
    .route({ method: 'DELETE', path: '/ipam/roles/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamRolesId: oc
    .route({ method: 'PATCH', path: '/ipam/roles/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'prefix_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'vlan_count?': type('number.integer'),
        'weight?': type('number.integer >= 0 & number.integer <= 32767'),
      }),
    )
    .output(RoleSchema),
  getIpamRouteTargets: oc
    .route({ method: 'GET', path: '/ipam/route-targets/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'importing_vrf_id?': type('string'),
        'importing_vrf?': type('string'),
        'exporting_vrf_id?': type('string'),
        'exporting_vrf?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'importing_vrf_id__n?': type('string'),
        'importing_vrf__n?': type('string'),
        'exporting_vrf_id__n?': type('string'),
        'exporting_vrf__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(RouteTargetSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RouteTargetSchema),
  putIpamRouteTargetsId: oc
    .route({ method: 'PUT', path: '/ipam/route-targets/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))
          .describe('Route target value (formatted in accordance with RFC 4360)'),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamRouteTargetsId: oc
    .route({ method: 'PATCH', path: '/ipam/route-targets/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))
          .describe('Route target value (formatted in accordance with RFC 4360)'),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
      }),
    )
    .output(RouteTargetSchema),
  getIpamServiceTemplates: oc
    .route({ method: 'GET', path: '/ipam/service-templates/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'protocol?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'protocol__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ServiceTemplateSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ServiceTemplateSchema),
  putIpamServiceTemplatesId: oc
    .route({ method: 'PUT', path: '/ipam/service-templates/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ports: type('number.integer >= 1 & number.integer <= 65535').array(),
        protocol: type("'tcp' | 'udp' | 'sctp'"),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamServiceTemplatesId: oc
    .route({ method: 'PATCH', path: '/ipam/service-templates/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ports: type('number.integer >= 1 & number.integer <= 65535').array(),
        protocol: type("'tcp' | 'udp' | 'sctp'"),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(ServiceTemplateSchema),
  getIpamServices: oc
    .route({ method: 'GET', path: '/ipam/services/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'protocol?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'virtual_machine_id?': type('string'),
        'virtual_machine?': type('string'),
        'ipaddress_id?': type('string'),
        'ipaddress?': type('string'),
        'port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'protocol__n?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'virtual_machine_id__n?': type('string'),
        'virtual_machine__n?': type('string'),
        'ipaddress_id__n?': type('string'),
        'ipaddress__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ServiceSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ServiceSchema),
  putIpamServicesId: oc
    .route({ method: 'PUT', path: '/ipam/services/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device?': type('number.integer | null'),
        'display?': type('string'),
        'ipaddresses?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ports: type('number.integer >= 1 & number.integer <= 65535').array(),
        protocol: type("'tcp' | 'udp' | 'sctp'"),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'virtual_machine?': type('number.integer | null'),
      }),
    )
    .output(ServiceSchema),
  deleteIpamServicesId: oc
    .route({ method: 'DELETE', path: '/ipam/services/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamServicesId: oc
    .route({ method: 'PATCH', path: '/ipam/services/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device?': type('number.integer | null'),
        'display?': type('string'),
        'ipaddresses?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ports: type('number.integer >= 1 & number.integer <= 65535').array(),
        protocol: type("'tcp' | 'udp' | 'sctp'"),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'virtual_machine?': type('number.integer | null'),
      }),
    )
    .output(ServiceSchema),
  getIpamVlanGroups: oc
    .route({ method: 'GET', path: '/ipam/vlan-groups/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'min_vid?': type('string'),
        'max_vid?': type('string'),
        'description?': type('string'),
        'scope_id?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'scope_type?': type('string'),
        'region?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sitegroup?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'site?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'location?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'rack?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'clustergroup?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cluster?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'min_vid__n?': type('string'),
        'min_vid__lte?': type('string'),
        'min_vid__lt?': type('string'),
        'min_vid__gte?': type('string'),
        'min_vid__gt?': type('string'),
        'max_vid__n?': type('string'),
        'max_vid__lte?': type('string'),
        'max_vid__lt?': type('string'),
        'max_vid__gte?': type('string'),
        'max_vid__gt?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'scope_id__n?': type('string'),
        'scope_id__lte?': type('string'),
        'scope_id__lt?': type('string'),
        'scope_id__gte?': type('string'),
        'scope_id__gt?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'scope_type__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(VLANGroupSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(VLANGroupSchema),
  putIpamVlanGroupsId: oc
    .route({ method: 'PUT', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'max_vid?': type('number.integer >= 1 & number.integer <= 4094').describe(
          'Highest permissible ID of a child VLAN',
        ),
        'min_vid?': type('number.integer >= 1 & number.integer <= 4094').describe(
          'Lowest permissible ID of a child VLAN',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'scope?': type({}),
        'scope_id?': type('number.integer | null'),
        'scope_type?': type('string | null'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'vlan_count?': type('number.integer'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamVlanGroupsId: oc
    .route({ method: 'PATCH', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'max_vid?': type('number.integer >= 1 & number.integer <= 4094').describe(
          'Highest permissible ID of a child VLAN',
        ),
        'min_vid?': type('number.integer >= 1 & number.integer <= 4094').describe(
          'Lowest permissible ID of a child VLAN',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'scope?': type({}),
        'scope_id?': type('number.integer | null'),
        'scope_type?': type('string | null'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'vlan_count?': type('number.integer'),
      }),
    )
    .output(VLANGroupSchema),
  getIpamVlanGroupsIdAvailableVlans: oc
    .route({ method: 'GET', path: '/ipam/vlan-groups/{id}/available-vlans/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(AvailableVLANSchema).array()),
  postIpamVlanGroupsIdAvailableVlans: oc
    .route({
      method: 'POST',
      path: '/ipam/vlan-groups/{id}/available-vlans/',
      tags: ['ipam'],
      successStatus: 201,
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'role?': type('number.integer | null'),
        'site?': type('number.integer | null'),
        'status?': type("'active' | 'reserved' | 'deprecated'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
      }),
    )
    .output(type(VLANSchema).array()),
  getIpamVlans: oc
    .route({ method: 'GET', path: '/ipam/vlans/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'vid?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'group_id?': type('string'),
        'group?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'status?': type('string'),
        'available_on_device?': type('string'),
        'available_on_virtualmachine?': type('string'),
        'l2vpn_id?': type('string'),
        'l2vpn?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'vid__n?': type('string'),
        'vid__lte?': type('string'),
        'vid__lt?': type('string'),
        'vid__gte?': type('string'),
        'vid__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'group_id__n?': type('string'),
        'group__n?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'status__n?': type('string'),
        'l2vpn_id__n?': type('string'),
        'l2vpn__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(VLANSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(VLANSchema),
  putIpamVlansId: oc
    .route({ method: 'PUT', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'group?': type('number.integer | null'),
        'l2vpn_termination?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'prefix_count?': type('number.integer'),
        'role?': type('number.integer | null'),
        'site?': type('number.integer | null'),
        'status?': type("'active' | 'reserved' | 'deprecated'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        vid: type('number.integer >= 1 & number.integer <= 4094'),
      }),
    )
    .output(VLANSchema),
  deleteIpamVlansId: oc
    .route({ method: 'DELETE', path: '/ipam/vlans/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamVlansId: oc
    .route({ method: 'PATCH', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'group?': type('number.integer | null'),
        'l2vpn_termination?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'prefix_count?': type('number.integer'),
        'role?': type('number.integer | null'),
        'site?': type('number.integer | null'),
        'status?': type("'active' | 'reserved' | 'deprecated'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        vid: type('number.integer >= 1 & number.integer <= 4094'),
      }),
    )
    .output(VLANSchema),
  getIpamVrfs: oc
    .route({ method: 'GET', path: '/ipam/vrfs/', tags: ['ipam'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'rd?': type('string'),
        'enforce_unique?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'import_target_id?': type('string'),
        'import_target?': type('string'),
        'export_target_id?': type('string'),
        'export_target?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'rd__n?': type('string'),
        'rd__ic?': type('string'),
        'rd__nic?': type('string'),
        'rd__iew?': type('string'),
        'rd__niew?': type('string'),
        'rd__isw?': type('string'),
        'rd__nisw?': type('string'),
        'rd__ie?': type('string'),
        'rd__nie?': type('string'),
        'rd__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'import_target_id__n?': type('string'),
        'import_target__n?': type('string'),
        'export_target_id__n?': type('string'),
        'export_target__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(VRFSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(VRFSchema),
  putIpamVrfsId: oc
    .route({ method: 'PUT', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'enforce_unique?': type('boolean').describe(
          'Prevent duplicate prefixes/IP addresses within this VRF',
        ),
        'export_targets?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'import_targets?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'ipaddress_count?': type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'prefix_count?': type('number.integer'),
        'rd?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
          ),
        )
          .or('null')
          .describe('Unique route distinguisher (as defined in RFC 4364)'),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
      }),
    )
    .output(VRFSchema),
  deleteIpamVrfsId: oc
    .route({ method: 'DELETE', path: '/ipam/vrfs/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchIpamVrfsId: oc
    .route({ method: 'PATCH', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'enforce_unique?': type('boolean').describe(
          'Prevent duplicate prefixes/IP addresses within this VRF',
        ),
        'export_targets?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'import_targets?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'ipaddress_count?': type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'prefix_count?': type('number.integer'),
        'rd?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
          ),
        )
          .or('null')
          .describe('Unique route distinguisher (as defined in RFC 4364)'),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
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
      type({
        'id?': type('string'),
        'content_type_id?': type('string'),
        'object_id?': type('string'),
        'priority?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'content_type?': type('string'),
        'contact_id?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'content_type_id__n?': type('string'),
        'object_id__n?': type('string'),
        'object_id__lte?': type('string'),
        'object_id__lt?': type('string'),
        'object_id__gte?': type('string'),
        'object_id__gt?': type('string'),
        'priority__n?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'content_type__n?': type('string'),
        'contact_id__n?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ContactAssignmentSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ContactAssignmentSchema),
  putTenancyContactAssignmentsId: oc
    .route({ method: 'PUT', path: '/tenancy/contact-assignments/{id}/', tags: ['tenancy'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        contact: type('number.integer'),
        content_type: type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'object?': type({}),
        object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'priority?': type("'primary' | 'secondary' | 'tertiary' | 'inactive'"),
        role: type('number.integer'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchTenancyContactAssignmentsId: oc
    .route({ method: 'PATCH', path: '/tenancy/contact-assignments/{id}/', tags: ['tenancy'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        contact: type('number.integer'),
        content_type: type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'object?': type({}),
        object_id: type('number.integer >= 0 & number.integer <= 9223372036854776000'),
        'priority?': type("'primary' | 'secondary' | 'tertiary' | 'inactive'"),
        role: type('number.integer'),
        'url?': type('string.url'),
      }),
    )
    .output(ContactAssignmentSchema),
  getTenancyContactGroups: oc
    .route({ method: 'GET', path: '/tenancy/contact-groups/', tags: ['tenancy'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'parent_id?': type('string'),
        'parent?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'parent_id__n?': type('string'),
        'parent__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ContactGroupSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ContactGroupSchema),
  putTenancyContactGroupsId: oc
    .route({ method: 'PUT', path: '/tenancy/contact-groups/{id}/', tags: ['tenancy'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'contact_count?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': type('number.integer | null'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchTenancyContactGroupsId: oc
    .route({ method: 'PATCH', path: '/tenancy/contact-groups/{id}/', tags: ['tenancy'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'contact_count?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': type('number.integer | null'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(ContactGroupSchema),
  getTenancyContactRoles: oc
    .route({ method: 'GET', path: '/tenancy/contact-roles/', tags: ['tenancy'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ContactRoleSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ContactRoleSchema),
  putTenancyContactRolesId: oc
    .route({ method: 'PUT', path: '/tenancy/contact-roles/{id}/', tags: ['tenancy'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchTenancyContactRolesId: oc
    .route({ method: 'PATCH', path: '/tenancy/contact-roles/{id}/', tags: ['tenancy'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(ContactRoleSchema),
  getTenancyContacts: oc
    .route({ method: 'GET', path: '/tenancy/contacts/', tags: ['tenancy'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'title?': type('string'),
        'phone?': type('string'),
        'email?': type('string'),
        'address?': type('string'),
        'link?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'group_id?': type('string'),
        'group?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'title__n?': type('string'),
        'title__ic?': type('string'),
        'title__nic?': type('string'),
        'title__iew?': type('string'),
        'title__niew?': type('string'),
        'title__isw?': type('string'),
        'title__nisw?': type('string'),
        'title__ie?': type('string'),
        'title__nie?': type('string'),
        'title__empty?': type('string'),
        'phone__n?': type('string'),
        'phone__ic?': type('string'),
        'phone__nic?': type('string'),
        'phone__iew?': type('string'),
        'phone__niew?': type('string'),
        'phone__isw?': type('string'),
        'phone__nisw?': type('string'),
        'phone__ie?': type('string'),
        'phone__nie?': type('string'),
        'phone__empty?': type('string'),
        'email__n?': type('string'),
        'email__ic?': type('string'),
        'email__nic?': type('string'),
        'email__iew?': type('string'),
        'email__niew?': type('string'),
        'email__isw?': type('string'),
        'email__nisw?': type('string'),
        'email__ie?': type('string'),
        'email__nie?': type('string'),
        'email__empty?': type('string'),
        'address__n?': type('string'),
        'address__ic?': type('string'),
        'address__nic?': type('string'),
        'address__iew?': type('string'),
        'address__niew?': type('string'),
        'address__isw?': type('string'),
        'address__nisw?': type('string'),
        'address__ie?': type('string'),
        'address__nie?': type('string'),
        'address__empty?': type('string'),
        'link__n?': type('string'),
        'link__ic?': type('string'),
        'link__nic?': type('string'),
        'link__iew?': type('string'),
        'link__niew?': type('string'),
        'link__isw?': type('string'),
        'link__nisw?': type('string'),
        'link__ie?': type('string'),
        'link__nie?': type('string'),
        'link__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'group_id__n?': type('string'),
        'group__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ContactSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ContactSchema),
  putTenancyContactsId: oc
    .route({ method: 'PUT', path: '/tenancy/contacts/{id}/', tags: ['tenancy'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'address?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'group?': type('number.integer | null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'tags?': type(NestedTagSchema).array(),
        'title?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchTenancyContactsId: oc
    .route({ method: 'PATCH', path: '/tenancy/contacts/{id}/', tags: ['tenancy'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'address?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'group?': type('number.integer | null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'link?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'tags?': type(NestedTagSchema).array(),
        'title?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'url?': type('string.url'),
      }),
    )
    .output(ContactSchema),
  getTenancyTenantGroups: oc
    .route({ method: 'GET', path: '/tenancy/tenant-groups/', tags: ['tenancy'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'parent_id?': type('string'),
        'parent?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'parent_id__n?': type('string'),
        'parent__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(TenantGroupSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TenantGroupSchema),
  putTenancyTenantGroupsId: oc
    .route({ method: 'PUT', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': type('number.integer | null'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'tenant_count?': type('number.integer'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchTenancyTenantGroupsId: oc
    .route({ method: 'PATCH', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': type('number.integer | null'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'tenant_count?': type('number.integer'),
        'url?': type('string.url'),
      }),
    )
    .output(TenantGroupSchema),
  getTenancyTenants: oc
    .route({ method: 'GET', path: '/tenancy/tenants/', tags: ['tenancy'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'group_id?': type('string'),
        'group?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'group_id__n?': type('string'),
        'group__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(TenantSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TenantSchema),
  putTenancyTenantsId: oc
    .route({ method: 'PUT', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'circuit_count?': type('number.integer'),
        'cluster_count?': type('number.integer'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'group?': type('number.integer | null'),
        'ipaddress_count?': type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'prefix_count?': type('number.integer'),
        'rack_count?': type('number.integer'),
        'site_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'virtualmachine_count?': type('number.integer'),
        'vlan_count?': type('number.integer'),
        'vrf_count?': type('number.integer'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchTenancyTenantsId: oc
    .route({ method: 'PATCH', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'circuit_count?': type('number.integer'),
        'cluster_count?': type('number.integer'),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'group?': type('number.integer | null'),
        'ipaddress_count?': type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'prefix_count?': type('number.integer'),
        'rack_count?': type('number.integer'),
        'site_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'virtualmachine_count?': type('number.integer'),
        'vlan_count?': type('number.integer'),
        'vrf_count?': type('number.integer'),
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
      type({
        'id?': type('string'),
        'name?': type('string'),
        'q?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(GroupSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GroupSchema),
  putUsersGroupsId: oc
    .route({ method: 'PUT', path: '/users/groups/{id}/', tags: ['users'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'display?': type('string'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        'url?': type('string.url'),
        'user_count?': type('number.integer'),
      }),
    )
    .output(GroupSchema),
  deleteUsersGroupsId: oc
    .route({ method: 'DELETE', path: '/users/groups/{id}/', tags: ['users'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchUsersGroupsId: oc
    .route({ method: 'PATCH', path: '/users/groups/{id}/', tags: ['users'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'display?': type('string'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
        'url?': type('string.url'),
        'user_count?': type('number.integer'),
      }),
    )
    .output(GroupSchema),
  getUsersPermissions: oc
    .route({ method: 'GET', path: '/users/permissions/', tags: ['users'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'enabled?': type('string'),
        'object_types?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
        'user_id?': type('string'),
        'user?': type('string'),
        'group_id?': type('string'),
        'group?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'object_types__n?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'user_id__n?': type('string'),
        'user__n?': type('string'),
        'group_id__n?': type('string'),
        'group__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ObjectPermissionSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ObjectPermissionSchema),
  putUsersPermissionsId: oc
    .route({ method: 'PUT', path: '/users/permissions/{id}/', tags: ['users'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        actions: type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
        )
          .array()
          .describe('The list of actions granted by this permission'),
        'constraints?': type(type({}))
          .or('null')
          .describe('Queryset filter matching the applicable objects of the selected type(s)'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'enabled?': type('boolean'),
        'groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        object_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'url?': type('string.url'),
        'users?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchUsersPermissionsId: oc
    .route({ method: 'PATCH', path: '/users/permissions/{id}/', tags: ['users'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        actions: type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
        )
          .array()
          .describe('The list of actions granted by this permission'),
        'constraints?': type(type({}))
          .or('null')
          .describe('Queryset filter matching the applicable objects of the selected type(s)'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'enabled?': type('boolean'),
        'groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        object_types: type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'url?': type('string.url'),
        'users?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(ObjectPermissionSchema),
  getUsersTokens: oc
    .route({ method: 'GET', path: '/users/tokens/', tags: ['users'] })
    .input(
      type({
        'id?': type('string'),
        'key?': type('string'),
        'write_enabled?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
        'user_id?': type('string'),
        'user?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'expires?': type('string'),
        'expires__gte?': type('string'),
        'expires__lte?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'key__n?': type('string'),
        'key__ic?': type('string'),
        'key__nic?': type('string'),
        'key__iew?': type('string'),
        'key__niew?': type('string'),
        'key__isw?': type('string'),
        'key__nisw?': type('string'),
        'key__ie?': type('string'),
        'key__nie?': type('string'),
        'key__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'user_id__n?': type('string'),
        'user__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(TokenSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TokenSchema),
  putUsersTokensId: oc
    .route({ method: 'PUT', path: '/users/tokens/{id}/', tags: ['users'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'allowed_ips?': type(IPNetworkSchema).array(),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'key?': type('string').narrow(
          (data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'),
        ),
        'last_used?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'url?': type('string.url'),
        user: type('number.integer'),
        'write_enabled?': type('boolean').describe(
          'Permit create/update/delete operations using this key',
        ),
      }),
    )
    .output(TokenSchema),
  deleteUsersTokensId: oc
    .route({ method: 'DELETE', path: '/users/tokens/{id}/', tags: ['users'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchUsersTokensId: oc
    .route({ method: 'PATCH', path: '/users/tokens/{id}/', tags: ['users'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'allowed_ips?': type(IPNetworkSchema).array(),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'expires?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'key?': type('string').narrow(
          (data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'),
        ),
        'last_used?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'url?': type('string.url'),
        user: type('number.integer'),
        'write_enabled?': type('boolean').describe(
          'Permit create/update/delete operations using this key',
        ),
      }),
    )
    .output(TokenSchema),
  getUsersUsers: oc
    .route({ method: 'GET', path: '/users/users/', tags: ['users'] })
    .input(
      type({
        'id?': type('string'),
        'username?': type('string'),
        'first_name?': type('string'),
        'last_name?': type('string'),
        'email?': type('string'),
        'is_staff?': type('string'),
        'is_active?': type('string'),
        'q?': type('string'),
        'group_id?': type('string'),
        'group?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'username__n?': type('string'),
        'username__ic?': type('string'),
        'username__nic?': type('string'),
        'username__iew?': type('string'),
        'username__niew?': type('string'),
        'username__isw?': type('string'),
        'username__nisw?': type('string'),
        'username__ie?': type('string'),
        'username__nie?': type('string'),
        'username__empty?': type('string'),
        'first_name__n?': type('string'),
        'first_name__ic?': type('string'),
        'first_name__nic?': type('string'),
        'first_name__iew?': type('string'),
        'first_name__niew?': type('string'),
        'first_name__isw?': type('string'),
        'first_name__nisw?': type('string'),
        'first_name__ie?': type('string'),
        'first_name__nie?': type('string'),
        'first_name__empty?': type('string'),
        'last_name__n?': type('string'),
        'last_name__ic?': type('string'),
        'last_name__nic?': type('string'),
        'last_name__iew?': type('string'),
        'last_name__niew?': type('string'),
        'last_name__isw?': type('string'),
        'last_name__nisw?': type('string'),
        'last_name__ie?': type('string'),
        'last_name__nie?': type('string'),
        'last_name__empty?': type('string'),
        'email__n?': type('string'),
        'email__ic?': type('string'),
        'email__nic?': type('string'),
        'email__iew?': type('string'),
        'email__niew?': type('string'),
        'email__isw?': type('string'),
        'email__nisw?': type('string'),
        'email__ie?': type('string'),
        'email__nie?': type('string'),
        'email__empty?': type('string'),
        'group_id__n?': type('string'),
        'group__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(UserSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserSchema),
  putUsersUsersId: oc
    .route({ method: 'PUT', path: '/users/users/{id}/', tags: ['users'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'date_joined?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'display?': type('string'),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        'groups?': type(
          type('number.integer').describe(
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          ),
        'is_active?': type('boolean').describe(
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        ),
        'is_staff?': type('boolean').describe(
          'Designates whether the user can log into this admin site.',
        ),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        password: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'url?': type('string.url'),
        username: type('string')
          .and(/^[\w.@+-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
      }),
    )
    .output(UserSchema),
  deleteUsersUsersId: oc
    .route({ method: 'DELETE', path: '/users/users/{id}/', tags: ['users'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchUsersUsersId: oc
    .route({ method: 'PATCH', path: '/users/users/{id}/', tags: ['users'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'date_joined?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'display?': type('string'),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        'groups?': type(
          type('number.integer').describe(
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          ),
        'is_active?': type('boolean').describe(
          'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        ),
        'is_staff?': type('boolean').describe(
          'Designates whether the user can log into this admin site.',
        ),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        password: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'url?': type('string.url'),
        username: type('string')
          .and(/^[\w.@+-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
      }),
    )
    .output(UserSchema),
  getVirtualizationClusterGroups: oc
    .route({ method: 'GET', path: '/virtualization/cluster-groups/', tags: ['virtualization'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ClusterGroupSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cluster_count?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchVirtualizationClusterGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/virtualization/cluster-groups/{id}/',
      tags: ['virtualization'],
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cluster_count?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(ClusterGroupSchema),
  getVirtualizationClusterTypes: oc
    .route({ method: 'GET', path: '/virtualization/cluster-types/', tags: ['virtualization'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ClusterTypeSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ClusterTypeSchema),
  putVirtualizationClusterTypesId: oc
    .route({ method: 'PUT', path: '/virtualization/cluster-types/{id}/', tags: ['virtualization'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cluster_count?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchVirtualizationClusterTypesId: oc
    .route({
      method: 'PATCH',
      path: '/virtualization/cluster-types/{id}/',
      tags: ['virtualization'],
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cluster_count?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
      }),
    )
    .output(ClusterTypeSchema),
  getVirtualizationClusters: oc
    .route({ method: 'GET', path: '/virtualization/clusters/', tags: ['virtualization'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'group_id?': type('string'),
        'group?': type('string'),
        'type_id?': type('string'),
        'type?': type('string'),
        'status?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'group_id__n?': type('string'),
        'group__n?': type('string'),
        'type_id__n?': type('string'),
        'type__n?': type('string'),
        'status__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ClusterSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ClusterSchema),
  putVirtualizationClustersId: oc
    .route({ method: 'PUT', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'group?': type('number.integer | null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'site?': type('number.integer | null'),
        'status?': type("'planned' | 'staging' | 'active' | 'decommissioning' | 'offline'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        type: type('number.integer'),
        'url?': type('string.url'),
        'virtualmachine_count?': type('number.integer'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchVirtualizationClustersId: oc
    .route({ method: 'PATCH', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'display?': type('string'),
        'group?': type('number.integer | null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'site?': type('number.integer | null'),
        'status?': type("'planned' | 'staging' | 'active' | 'decommissioning' | 'offline'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        type: type('number.integer'),
        'url?': type('string.url'),
        'virtualmachine_count?': type('number.integer'),
      }),
    )
    .output(ClusterSchema),
  getVirtualizationInterfaces: oc
    .route({ method: 'GET', path: '/virtualization/interfaces/', tags: ['virtualization'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'enabled?': type('string'),
        'mtu?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'cluster_id?': type('string'),
        'cluster?': type('string'),
        'virtual_machine_id?': type('string'),
        'virtual_machine?': type('string'),
        'parent_id?': type('string'),
        'bridge_id?': type('string'),
        'mac_address?': type('string'),
        'vrf_id?': type('string'),
        'vrf?': type('string'),
        'l2vpn_id?': type('string'),
        'l2vpn?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'mtu__n?': type('string'),
        'mtu__lte?': type('string'),
        'mtu__lt?': type('string'),
        'mtu__gte?': type('string'),
        'mtu__gt?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'cluster_id__n?': type('string'),
        'cluster__n?': type('string'),
        'virtual_machine_id__n?': type('string'),
        'virtual_machine__n?': type('string'),
        'parent_id__n?': type('string'),
        'bridge_id__n?': type('string'),
        'mac_address__n?': type('string'),
        'mac_address__ic?': type('string'),
        'mac_address__nic?': type('string'),
        'mac_address__iew?': type('string'),
        'mac_address__niew?': type('string'),
        'mac_address__isw?': type('string'),
        'mac_address__nisw?': type('string'),
        'mac_address__ie?': type('string'),
        'mac_address__nie?': type('string'),
        'vrf_id__n?': type('string'),
        'vrf__n?': type('string'),
        'l2vpn_id__n?': type('string'),
        'l2vpn__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(VMInterfaceSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(VMInterfaceSchema),
  putVirtualizationInterfacesId: oc
    .route({ method: 'PUT', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bridge?': type('number.integer | null'),
        'count_fhrp_groups?': type('number.integer'),
        'count_ipaddresses?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'enabled?': type('boolean'),
        'l2vpn_termination?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'mac_address?': type('string | null'),
        'mode?': type("'access' | 'tagged' | 'tagged-all'"),
        'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'parent?': type('number.integer | null'),
        'tagged_vlans?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(NestedTagSchema).array(),
        'untagged_vlan?': type('number.integer | null'),
        'url?': type('string.url'),
        virtual_machine: type('number.integer'),
        'vrf?': type('number.integer | null'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchVirtualizationInterfacesId: oc
    .route({ method: 'PATCH', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bridge?': type('number.integer | null'),
        'count_fhrp_groups?': type('number.integer'),
        'count_ipaddresses?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'enabled?': type('boolean'),
        'l2vpn_termination?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'mac_address?': type('string | null'),
        'mode?': type("'access' | 'tagged' | 'tagged-all'"),
        'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'parent?': type('number.integer | null'),
        'tagged_vlans?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(NestedTagSchema).array(),
        'untagged_vlan?': type('number.integer | null'),
        'url?': type('string.url'),
        virtual_machine: type('number.integer'),
        'vrf?': type('number.integer | null'),
      }),
    )
    .output(VMInterfaceSchema),
  getVirtualizationVirtualMachines: oc
    .route({ method: 'GET', path: '/virtualization/virtual-machines/', tags: ['virtualization'] })
    .input(
      type({
        'id?': type('string'),
        'cluster?': type('string'),
        'vcpus?': type('string'),
        'memory?': type('string'),
        'disk?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'contact?': type('string'),
        'contact_role?': type('string'),
        'contact_group?': type('string'),
        'local_context_data?': type('string'),
        'status?': type('string'),
        'cluster_group_id?': type('string'),
        'cluster_group?': type('string'),
        'cluster_type_id?': type('string'),
        'cluster_type?': type('string'),
        'cluster_id?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_group_id?': type('string'),
        'site_group?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'name?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'platform_id?': type('string'),
        'platform?': type('string'),
        'mac_address?': type('string'),
        'has_primary_ip?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'cluster__n?': type('string'),
        'vcpus__n?': type('string'),
        'vcpus__lte?': type('string'),
        'vcpus__lt?': type('string'),
        'vcpus__gte?': type('string'),
        'vcpus__gt?': type('string'),
        'memory__n?': type('string'),
        'memory__lte?': type('string'),
        'memory__lt?': type('string'),
        'memory__gte?': type('string'),
        'memory__gt?': type('string'),
        'disk__n?': type('string'),
        'disk__lte?': type('string'),
        'disk__lt?': type('string'),
        'disk__gte?': type('string'),
        'disk__gt?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'contact__n?': type('string'),
        'contact_role__n?': type('string'),
        'contact_group__n?': type('string'),
        'status__n?': type('string'),
        'cluster_group_id__n?': type('string'),
        'cluster_group__n?': type('string'),
        'cluster_type_id__n?': type('string'),
        'cluster_type__n?': type('string'),
        'cluster_id__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_group_id__n?': type('string'),
        'site_group__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'platform_id__n?': type('string'),
        'platform__n?': type('string'),
        'mac_address__n?': type('string'),
        'mac_address__ic?': type('string'),
        'mac_address__nic?': type('string'),
        'mac_address__iew?': type('string'),
        'mac_address__niew?': type('string'),
        'mac_address__isw?': type('string'),
        'mac_address__nisw?': type('string'),
        'mac_address__ie?': type('string'),
        'mac_address__nie?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(VirtualMachineWithConfigContextSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cluster?': type('number.integer | null'),
        'comments?': type('string'),
        'config_context?': type({}),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device?': type('number.integer | null'),
        'disk?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'local_context_data?': type(type({})).or('null'),
        'memory?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'platform?': type('number.integer | null'),
        'primary_ip?': type('string'),
        'primary_ip4?': type('number.integer | null'),
        'primary_ip6?': type('number.integer | null'),
        'role?': type('number.integer | null'),
        'site?': type('number.integer | null'),
        'status?': type(
          "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'",
        ),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        'vcpus?': type('number >= 0.01 | null'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchVirtualizationVirtualMachinesId: oc
    .route({
      method: 'PATCH',
      path: '/virtualization/virtual-machines/{id}/',
      tags: ['virtualization'],
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cluster?': type('number.integer | null'),
        'comments?': type('string'),
        'config_context?': type({}),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device?': type('number.integer | null'),
        'disk?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'local_context_data?': type(type({})).or('null'),
        'memory?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'platform?': type('number.integer | null'),
        'primary_ip?': type('string'),
        'primary_ip4?': type('number.integer | null'),
        'primary_ip6?': type('number.integer | null'),
        'role?': type('number.integer | null'),
        'site?': type('number.integer | null'),
        'status?': type(
          "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'",
        ),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        'vcpus?': type('number >= 0.01 | null'),
      }),
    )
    .output(VirtualMachineWithConfigContextSchema),
  getWirelessWirelessLanGroups: oc
    .route({ method: 'GET', path: '/wireless/wireless-lan-groups/', tags: ['wireless'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'parent_id?': type('string'),
        'parent?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'name__empty?': type('string'),
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'slug__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'parent_id__n?': type('string'),
        'parent__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(WirelessLANGroupSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WirelessLANGroupSchema),
  putWirelessWirelessLanGroupsId: oc
    .route({ method: 'PUT', path: '/wireless/wireless-lan-groups/{id}/', tags: ['wireless'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': type('number.integer | null'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'wirelesslan_count?': type('number.integer'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchWirelessWirelessLanGroupsId: oc
    .route({ method: 'PATCH', path: '/wireless/wireless-lan-groups/{id}/', tags: ['wireless'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        '_depth?': type('number.integer'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'parent?': type('number.integer | null'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tags?': type(NestedTagSchema).array(),
        'url?': type('string.url'),
        'wirelesslan_count?': type('number.integer'),
      }),
    )
    .output(WirelessLANGroupSchema),
  getWirelessWirelessLans: oc
    .route({ method: 'GET', path: '/wireless/wireless-lans/', tags: ['wireless'] })
    .input(
      type({
        'id?': type('string'),
        'ssid?': type('string'),
        'auth_psk?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'group_id?': type('string'),
        'group?': type('string'),
        'status?': type('string'),
        'vlan_id?': type('string'),
        'auth_type?': type('string'),
        'auth_cipher?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'ssid__n?': type('string'),
        'ssid__ic?': type('string'),
        'ssid__nic?': type('string'),
        'ssid__iew?': type('string'),
        'ssid__niew?': type('string'),
        'ssid__isw?': type('string'),
        'ssid__nisw?': type('string'),
        'ssid__ie?': type('string'),
        'ssid__nie?': type('string'),
        'ssid__empty?': type('string'),
        'auth_psk__n?': type('string'),
        'auth_psk__ic?': type('string'),
        'auth_psk__nic?': type('string'),
        'auth_psk__iew?': type('string'),
        'auth_psk__niew?': type('string'),
        'auth_psk__isw?': type('string'),
        'auth_psk__nisw?': type('string'),
        'auth_psk__ie?': type('string'),
        'auth_psk__nie?': type('string'),
        'auth_psk__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'group_id__n?': type('string'),
        'group__n?': type('string'),
        'status__n?': type('string'),
        'vlan_id__n?': type('string'),
        'auth_type__n?': type('string'),
        'auth_cipher__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(WirelessLANSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WirelessLANSchema),
  putWirelessWirelessLansId: oc
    .route({ method: 'PUT', path: '/wireless/wireless-lans/{id}/', tags: ['wireless'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'auth_cipher?': type("'auto' | 'tkip' | 'aes'"),
        'auth_psk?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'auth_type?': type("'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'"),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'group?': type('number.integer | null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        ssid: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'status?': type("'active' | 'reserved' | 'disabled' | 'deprecated'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        'vlan?': type('number.integer | null'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchWirelessWirelessLansId: oc
    .route({ method: 'PATCH', path: '/wireless/wireless-lans/{id}/', tags: ['wireless'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'auth_cipher?': type("'auto' | 'tkip' | 'aes'"),
        'auth_psk?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'auth_type?': type("'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'"),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        'group?': type('number.integer | null'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        ssid: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'status?': type("'active' | 'reserved' | 'disabled' | 'deprecated'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
        'vlan?': type('number.integer | null'),
      }),
    )
    .output(WirelessLANSchema),
  getWirelessWirelessLinks: oc
    .route({ method: 'GET', path: '/wireless/wireless-links/', tags: ['wireless'] })
    .input(
      type({
        'id?': type('string'),
        'ssid?': type('string'),
        'auth_psk?': type('string'),
        'description?': type('string'),
        'created?': type('string'),
        'last_updated?': type('string'),
        'q?': type('string'),
        'tag?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'interface_a_id?': type('string'),
        'interface_b_id?': type('string'),
        'status?': type('string'),
        'auth_type?': type('string'),
        'auth_cipher?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'ssid__n?': type('string'),
        'ssid__ic?': type('string'),
        'ssid__nic?': type('string'),
        'ssid__iew?': type('string'),
        'ssid__niew?': type('string'),
        'ssid__isw?': type('string'),
        'ssid__nisw?': type('string'),
        'ssid__ie?': type('string'),
        'ssid__nie?': type('string'),
        'ssid__empty?': type('string'),
        'auth_psk__n?': type('string'),
        'auth_psk__ic?': type('string'),
        'auth_psk__nic?': type('string'),
        'auth_psk__iew?': type('string'),
        'auth_psk__niew?': type('string'),
        'auth_psk__isw?': type('string'),
        'auth_psk__nisw?': type('string'),
        'auth_psk__ie?': type('string'),
        'auth_psk__nie?': type('string'),
        'auth_psk__empty?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'description__empty?': type('string'),
        'created__n?': type('string'),
        'created__lte?': type('string'),
        'created__lt?': type('string'),
        'created__gte?': type('string'),
        'created__gt?': type('string'),
        'last_updated__n?': type('string'),
        'last_updated__lte?': type('string'),
        'last_updated__lt?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__gt?': type('string'),
        'tag__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'interface_a_id__n?': type('string'),
        'interface_a_id__lte?': type('string'),
        'interface_a_id__lt?': type('string'),
        'interface_a_id__gte?': type('string'),
        'interface_a_id__gt?': type('string'),
        'interface_b_id__n?': type('string'),
        'interface_b_id__lte?': type('string'),
        'interface_b_id__lt?': type('string'),
        'interface_b_id__gte?': type('string'),
        'interface_b_id__gt?': type('string'),
        'status__n?': type('string'),
        'auth_type__n?': type('string'),
        'auth_cipher__n?': type('string'),
        'ordering?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(WirelessLinkSchema).array(),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WirelessLinkSchema),
  putWirelessWirelessLinksId: oc
    .route({ method: 'PUT', path: '/wireless/wireless-links/{id}/', tags: ['wireless'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'auth_cipher?': type("'auto' | 'tkip' | 'aes'"),
        'auth_psk?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'auth_type?': type("'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'"),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        interface_a: type('number.integer'),
        interface_b: type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'ssid?': type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'status?': type("'connected' | 'planned' | 'decommissioning'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchWirelessWirelessLinksId: oc
    .route({ method: 'PATCH', path: '/wireless/wireless-links/{id}/', tags: ['wireless'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'auth_cipher?': type("'auto' | 'tkip' | 'aes'"),
        'auth_psk?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'auth_type?': type("'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'"),
        'comments?': type('string'),
        'created?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display?': type('string'),
        interface_a: type('number.integer'),
        interface_b: type('number.integer'),
        'last_updated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'ssid?': type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'status?': type("'connected' | 'planned' | 'decommissioning'"),
        'tags?': type(NestedTagSchema).array(),
        'tenant?': type('number.integer | null'),
        'url?': type('string.url'),
      }),
    )
    .output(WirelessLinkSchema),
}
