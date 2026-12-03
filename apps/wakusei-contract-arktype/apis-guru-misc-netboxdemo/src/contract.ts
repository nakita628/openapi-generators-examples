import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AggregateSchema,
  AvailableIPSchema,
  AvailablePrefixSchema,
  CableSchema,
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
  DeviceBaySchema,
  DeviceBayTemplateSchema,
  DeviceInterfaceSchema,
  DeviceNAPALMSchema,
  DeviceRoleSchema,
  DeviceSchema,
  DeviceTypeSchema,
  DeviceWithConfigContextSchema,
  ExportTemplateSchema,
  FrontPortSchema,
  FrontPortTemplateSchema,
  GraphSchema,
  IPAddressSchema,
  ImageAttachmentSchema,
  InterfaceConnectionSchema,
  InterfaceTemplateSchema,
  InventoryItemSchema,
  ManufacturerSchema,
  NestedCableSchema,
  NestedDeviceSchema,
  ObjectChangeSchema,
  PlatformSchema,
  PowerFeedSchema,
  PowerOutletSchema,
  PowerOutletTemplateSchema,
  PowerPanelSchema,
  PowerPortSchema,
  PowerPortTemplateSchema,
  PrefixSchema,
  ProviderSchema,
  RIRSchema,
  RackGroupSchema,
  RackReservationSchema,
  RackRoleSchema,
  RackSchema,
  RackUnitSchema,
  RearPortSchema,
  RearPortTemplateSchema,
  RegionSchema,
  RoleSchema,
  SecretRoleSchema,
  SecretSchema,
  ServiceSchema,
  SiteSchema,
  TagSchema,
  TenantGroupSchema,
  TenantSchema,
  VLANGroupSchema,
  VLANSchema,
  VRFSchema,
  VirtualChassisSchema,
  VirtualMachineInterfaceSchema,
  VirtualMachineWithConfigContextSchema,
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
  WritableDeviceBaySchema,
  WritableDeviceBayTemplateSchema,
  WritableDeviceInterfaceSchema,
  WritableDeviceTypeSchema,
  WritableDeviceWithConfigContextSchema,
  WritableExportTemplateSchema,
  WritableFrontPortSchema,
  WritableFrontPortTemplateSchema,
  WritableIPAddressSchema,
  WritableInterfaceTemplateSchema,
  WritableInventoryItemSchema,
  WritablePlatformSchema,
  WritablePowerFeedSchema,
  WritablePowerOutletSchema,
  WritablePowerOutletTemplateSchema,
  WritablePowerPanelSchema,
  WritablePowerPortSchema,
  WritablePowerPortTemplateSchema,
  WritablePrefixSchema,
  WritableRackGroupSchema,
  WritableRackReservationSchema,
  WritableRackSchema,
  WritableRearPortSchema,
  WritableRearPortTemplateSchema,
  WritableRegionSchema,
  WritableSecretSchema,
  WritableServiceSchema,
  WritableSiteSchema,
  WritableTenantGroupSchema,
  WritableTenantSchema,
  WritableVLANGroupSchema,
  WritableVLANSchema,
  WritableVRFSchema,
  WritableVirtualChassisSchema,
  WritableVirtualMachineInterfaceSchema,
  WritableVirtualMachineWithConfigContextSchema,
} from './components'

export const contract = {
  getCircuitsCircuitTerminations: oc
    .route({
      method: 'GET',
      path: '/circuits/circuit-terminations/',
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'term_side?': type('string'),
        'port_speed?': type('string'),
        'upstream_speed?': type('string'),
        'xconnect_id?': type('string'),
        'q?': type('string'),
        'circuit_id?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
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
        'circuit_id__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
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
  getCircuitsCircuitTerminationsId: oc
    .route({
      method: 'GET',
      path: '/circuits/circuit-terminations/{id}/',
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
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
  putCircuitsCircuitTerminationsId: oc
    .route({ method: 'PUT', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cable?': NestedCableSchema,
        circuit: type('number.integer'),
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': type('string'),
        'connection_status?': type('false | true'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        port_speed: type('number.integer >= 0 & number.integer <= 2147483647'),
        'pp_info?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        site: type('number.integer'),
        term_side: type("'A' | 'Z'"),
        'upstream_speed?': type(
          'number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Upstream speed, if different from port speed'),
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
        'cable?': NestedCableSchema,
        circuit: type('number.integer'),
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': type('string'),
        'connection_status?': type('false | true'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        port_speed: type('number.integer >= 0 & number.integer <= 2147483647'),
        'pp_info?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        site: type('number.integer'),
        term_side: type("'A' | 'Z'"),
        'upstream_speed?': type(
          'number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Upstream speed, if different from port speed'),
        'xconnect_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      }),
    )
    .output(CircuitTerminationSchema),
  getCircuitsCircuitTypes: oc
    .route({
      method: 'GET',
      path: '/circuits/circuit-types/',
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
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
  getCircuitsCircuitTypesId: oc
    .route({
      method: 'GET',
      path: '/circuits/circuit-types/{id}/',
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
    })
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(CircuitTypeSchema),
  getCircuitsCircuits: oc
    .route({
      method: 'GET',
      path: '/circuits/circuits/',
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'cid?': type('string'),
        'install_date?': type('string'),
        'commit_rate?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'provider_id?': type('string'),
        'provider?': type('string'),
        'type_id?': type('string'),
        'type?': type('string'),
        'status?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'tag?': type('string'),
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
        'install_date__n?': type('string'),
        'install_date__lte?': type('string'),
        'install_date__lt?': type('string'),
        'install_date__gte?': type('string'),
        'install_date__gt?': type('string'),
        'commit_rate__n?': type('string'),
        'commit_rate__lte?': type('string'),
        'commit_rate__lt?': type('string'),
        'commit_rate__gte?': type('string'),
        'commit_rate__gt?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'provider_id__n?': type('string'),
        'provider__n?': type('string'),
        'type_id__n?': type('string'),
        'type__n?': type('string'),
        'status__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'tag__n?': type('string'),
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
  getCircuitsCircuitsId: oc
    .route({
      method: 'GET',
      path: '/circuits/circuits/{id}/',
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
    })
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
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'comments?': type('string'),
        'commit_rate?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'install_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        provider: type('number.integer'),
        'status?': type(
          "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        'termination_a?': type('string'),
        'termination_z?': type('string'),
        type: type('number.integer'),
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
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'comments?': type('string'),
        'commit_rate?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'install_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        provider: type('number.integer'),
        'status?': type(
          "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        'termination_a?': type('string'),
        'termination_z?': type('string'),
        type: type('number.integer'),
      }),
    )
    .output(CircuitSchema),
  getCircuitsProviders: oc
    .route({
      method: 'GET',
      path: '/circuits/providers/',
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'asn?': type('string'),
        'account?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'asn__n?': type('string'),
        'asn__lte?': type('string'),
        'asn__lt?': type('string'),
        'asn__gte?': type('string'),
        'asn__gt?': type('string'),
        'account__n?': type('string'),
        'account__ic?': type('string'),
        'account__nic?': type('string'),
        'account__iew?': type('string'),
        'account__niew?': type('string'),
        'account__isw?': type('string'),
        'account__nisw?': type('string'),
        'account__ie?': type('string'),
        'account__nie?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'tag__n?': type('string'),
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
    .input(ProviderSchema)
    .output(ProviderSchema),
  getCircuitsProvidersId: oc
    .route({
      method: 'GET',
      path: '/circuits/providers/{id}/',
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
    })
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
        'admin_contact?': type('string'),
        'asn?': type('number.integer >= 1 & number.integer <= 4294967295 | null').describe(
          '32-bit autonomous system number',
        ),
        'circuit_count?': type('number.integer'),
        'comments?': type('string'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'noc_contact?': type('string'),
        'portal_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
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
        'admin_contact?': type('string'),
        'asn?': type('number.integer >= 1 & number.integer <= 4294967295 | null').describe(
          '32-bit autonomous system number',
        ),
        'circuit_count?': type('number.integer'),
        'comments?': type('string'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'noc_contact?': type('string'),
        'portal_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(ProviderSchema),
  getCircuitsProvidersIdGraphs: oc
    .route({
      method: 'GET',
      path: '/circuits/providers/{id}/graphs/',
      tags: ['circuits'],
      description: 'A convenience method for rendering graphs for a particular provider.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ProviderSchema),
  getDcimCables: oc
    .route({
      method: 'GET',
      path: '/dcim/cables/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'label?': type('string'),
        'length?': type('string'),
        'length_unit?': type('string'),
        'q?': type('string'),
        'type?': type('string'),
        'status?': type('string'),
        'color?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'rack_id?': type('string'),
        'rack?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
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
        'length__n?': type('string'),
        'length__lte?': type('string'),
        'length__lt?': type('string'),
        'length__gte?': type('string'),
        'length__gt?': type('string'),
        'length_unit__n?': type('string'),
        'type__n?': type('string'),
        'status__n?': type('string'),
        'color__n?': type('string'),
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
  getDcimCablesId: oc
    .route({
      method: 'GET',
      path: '/dcim/cables/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'label?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'length?': type('number.integer >= 0 & number.integer <= 32767 | null'),
        'length_unit?': type("'m' | 'cm' | 'ft' | 'in'"),
        'status?': type("'connected' | 'planned' | 'decommissioning'"),
        'termination_a?': type({ '[string]': 'string' }),
        termination_a_id: type('number.integer >= 0 & number.integer <= 2147483647'),
        termination_a_type: type('string'),
        'termination_b?': type({ '[string]': 'string' }),
        termination_b_id: type('number.integer >= 0 & number.integer <= 2147483647'),
        termination_b_type: type('string'),
        'type?': type.enumerated(
          'cat3',
          'cat5',
          'cat5e',
          'cat6',
          'cat6a',
          'cat7',
          'dac-active',
          'dac-passive',
          'mrj21-trunk',
          'coaxial',
          'mmf',
          'mmf-om1',
          'mmf-om2',
          'mmf-om3',
          'mmf-om4',
          'smf',
          'smf-os1',
          'smf-os2',
          'aoc',
          'power',
        ),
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
        'color?': type('string')
          .and(/^[0-9a-f]{6}$/)
          .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters')),
        'label?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'length?': type('number.integer >= 0 & number.integer <= 32767 | null'),
        'length_unit?': type("'m' | 'cm' | 'ft' | 'in'"),
        'status?': type("'connected' | 'planned' | 'decommissioning'"),
        'termination_a?': type({ '[string]': 'string' }),
        termination_a_id: type('number.integer >= 0 & number.integer <= 2147483647'),
        termination_a_type: type('string'),
        'termination_b?': type({ '[string]': 'string' }),
        termination_b_id: type('number.integer >= 0 & number.integer <= 2147483647'),
        termination_b_type: type('string'),
        'type?': type.enumerated(
          'cat3',
          'cat5',
          'cat5e',
          'cat6',
          'cat6a',
          'cat7',
          'dac-active',
          'dac-passive',
          'mrj21-trunk',
          'coaxial',
          'mmf',
          'mmf-om1',
          'mmf-om2',
          'mmf-om3',
          'mmf-om4',
          'smf',
          'smf-os1',
          'smf-os2',
          'aoc',
          'power',
        ),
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
  getDcimConsoleConnections: oc
    .route({ method: 'GET', path: '/dcim/console-connections/', tags: ['dcim'] })
    .input(
      type({
        'name?': type('string'),
        'connection_status?': type('string'),
        'site?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'connection_status__n?': type('string'),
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
  getDcimConsolePortTemplates: oc
    .route({
      method: 'GET',
      path: '/dcim/console-port-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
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
        'type__n?': type('string'),
        'devicetype_id__n?': type('string'),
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
  getDcimConsolePortTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/console-port-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
        ),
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
        device_type: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
        ),
      }),
    )
    .output(ConsolePortTemplateSchema),
  getDcimConsolePorts: oc
    .route({
      method: 'GET',
      path: '/dcim/console-ports/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'connection_status?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'tag?': type('string'),
        'type?': type('string'),
        'cabled?': type('string'),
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
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'connection_status__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'tag__n?': type('string'),
        'type__n?': type('string'),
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
  getDcimConsolePortsId: oc
    .route({
      method: 'GET',
      path: '/dcim/console-ports/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimConsolePortsId: oc
    .route({ method: 'PUT', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cable?': NestedCableSchema,
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': type('string'),
        'connection_status?': type('false | true'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
        ).describe('Physical port type'),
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
        'cable?': NestedCableSchema,
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': type('string'),
        'connection_status?': type('false | true'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
        ).describe('Physical port type'),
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
    .route({
      method: 'GET',
      path: '/dcim/console-server-port-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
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
        'type__n?': type('string'),
        'devicetype_id__n?': type('string'),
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
  getDcimConsoleServerPortTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/console-server-port-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
        ),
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
        device_type: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
        ),
      }),
    )
    .output(ConsoleServerPortTemplateSchema),
  getDcimConsoleServerPorts: oc
    .route({
      method: 'GET',
      path: '/dcim/console-server-ports/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'connection_status?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'tag?': type('string'),
        'type?': type('string'),
        'cabled?': type('string'),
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
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'connection_status__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'tag__n?': type('string'),
        'type__n?': type('string'),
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
  getDcimConsoleServerPortsId: oc
    .route({
      method: 'GET',
      path: '/dcim/console-server-ports/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimConsoleServerPortsId: oc
    .route({ method: 'PUT', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cable?': NestedCableSchema,
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': type('string'),
        'connection_status?': type('false | true'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
        ).describe('Physical port type'),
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
        'cable?': NestedCableSchema,
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': type('string'),
        'connection_status?': type('false | true'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'type?': type(
          "'de-9' | 'db-25' | 'rj-11' | 'rj-12' | 'rj-45' | 'usb-a' | 'usb-b' | 'usb-c' | 'usb-mini-a' | 'usb-mini-b' | 'usb-micro-a' | 'usb-micro-b' | 'other'",
        ).describe('Physical port type'),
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
    .route({
      method: 'GET',
      path: '/dcim/device-bay-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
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
        'devicetype_id__n?': type('string'),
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
  getDcimDeviceBayTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/device-bay-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        device_type: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeviceBayTemplateSchema),
  getDcimDeviceBays: oc
    .route({
      method: 'GET',
      path: '/dcim/device-bays/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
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
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'tag__n?': type('string'),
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
  getDcimDeviceBaysId: oc
    .route({
      method: 'GET',
      path: '/dcim/device-bays/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'installed_device?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'installed_device?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(DeviceBaySchema),
  getDcimDeviceRoles: oc
    .route({
      method: 'GET',
      path: '/dcim/device-roles/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'color?': type('string'),
        'vm_role?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'color__n?': type('string'),
        'color__ic?': type('string'),
        'color__nic?': type('string'),
        'color__iew?': type('string'),
        'color__niew?': type('string'),
        'color__isw?': type('string'),
        'color__nisw?': type('string'),
        'color__ie?': type('string'),
        'color__nie?': type('string'),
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
  getDcimDeviceRolesId: oc
    .route({
      method: 'GET',
      path: '/dcim/device-roles/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'virtualmachine_count?': type('number.integer'),
        'vm_role?': type('boolean').describe('Virtual machines may be assigned to this role'),
      }),
    )
    .output(DeviceRoleSchema),
  getDcimDeviceTypes: oc
    .route({
      method: 'GET',
      path: '/dcim/device-types/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'model?': type('string'),
        'slug?': type('string'),
        'part_number?': type('string'),
        'u_height?': type('string'),
        'is_full_depth?': type('string'),
        'subdevice_role?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'manufacturer_id?': type('string'),
        'manufacturer?': type('string'),
        'console_ports?': type('string'),
        'console_server_ports?': type('string'),
        'power_ports?': type('string'),
        'power_outlets?': type('string'),
        'interfaces?': type('string'),
        'pass_through_ports?': type('string'),
        'device_bays?': type('string'),
        'tag?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'part_number__n?': type('string'),
        'part_number__ic?': type('string'),
        'part_number__nic?': type('string'),
        'part_number__iew?': type('string'),
        'part_number__niew?': type('string'),
        'part_number__isw?': type('string'),
        'part_number__nisw?': type('string'),
        'part_number__ie?': type('string'),
        'part_number__nie?': type('string'),
        'u_height__n?': type('string'),
        'u_height__lte?': type('string'),
        'u_height__lt?': type('string'),
        'u_height__gte?': type('string'),
        'u_height__gt?': type('string'),
        'subdevice_role__n?': type('string'),
        'manufacturer_id__n?': type('string'),
        'manufacturer__n?': type('string'),
        'tag__n?': type('string'),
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
  getDcimDeviceTypesId: oc
    .route({
      method: 'GET',
      path: '/dcim/device-types/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'comments?': type('string'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'device_count?': type('number.integer'),
        'display_name?': type('string'),
        'front_image?': type('string.url'),
        'is_full_depth?': type('boolean').describe(
          'Device consumes both front and rear rack faces',
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        manufacturer: type('number.integer'),
        model: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'part_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Discrete part number (optional)'),
        'rear_image?': type('string.url'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'subdevice_role?': type("'parent' | 'child'").describe(
          'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'u_height?': type('number.integer >= 0 & number.integer <= 32767'),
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
        'comments?': type('string'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'device_count?': type('number.integer'),
        'display_name?': type('string'),
        'front_image?': type('string.url'),
        'is_full_depth?': type('boolean').describe(
          'Device consumes both front and rear rack faces',
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        manufacturer: type('number.integer'),
        model: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'part_number?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Discrete part number (optional)'),
        'rear_image?': type('string.url'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'subdevice_role?': type("'parent' | 'child'").describe(
          'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'u_height?': type('number.integer >= 0 & number.integer <= 32767'),
      }),
    )
    .output(DeviceTypeSchema),
  getDcimDevices: oc
    .route({
      method: 'GET',
      path: '/dcim/devices/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'asset_tag?': type('string'),
        'face?': type('string'),
        'position?': type('string'),
        'vc_position?': type('string'),
        'vc_priority?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'local_context_data?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'manufacturer_id?': type('string'),
        'manufacturer?': type('string'),
        'device_type_id?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'platform_id?': type('string'),
        'platform?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'rack_group_id?': type('string'),
        'rack_id?': type('string'),
        'cluster_id?': type('string'),
        'model?': type('string'),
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
        'device_bays?': type('string'),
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
        'asset_tag__n?': type('string'),
        'asset_tag__ic?': type('string'),
        'asset_tag__nic?': type('string'),
        'asset_tag__iew?': type('string'),
        'asset_tag__niew?': type('string'),
        'asset_tag__isw?': type('string'),
        'asset_tag__nisw?': type('string'),
        'asset_tag__ie?': type('string'),
        'asset_tag__nie?': type('string'),
        'face__n?': type('string'),
        'position__n?': type('string'),
        'position__lte?': type('string'),
        'position__lt?': type('string'),
        'position__gte?': type('string'),
        'position__gt?': type('string'),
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
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'manufacturer_id__n?': type('string'),
        'manufacturer__n?': type('string'),
        'device_type_id__n?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'platform_id__n?': type('string'),
        'platform__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'rack_group_id__n?': type('string'),
        'rack_id__n?': type('string'),
        'cluster_id__n?': type('string'),
        'model__n?': type('string'),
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
        'virtual_chassis_id__n?': type('string'),
        'tag__n?': type('string'),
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
  getDcimDevicesId: oc
    .route({
      method: 'GET',
      path: '/dcim/devices/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'asset_tag?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('A unique tag used to identify this device'),
        'cluster?': type('number.integer | null'),
        'comments?': type('string'),
        'config_context?': type({ '[string]': 'string' }),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        device_role: type('number.integer'),
        device_type: type('number.integer'),
        'display_name?': type('string'),
        'face?': type("'front' | 'rear'"),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'local_context_data?': type('string | null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
          ),
        ).or('null'),
        'parent_device?': NestedDeviceSchema,
        'platform?': type('number.integer | null'),
        'position?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'The lowest-numbered unit occupied by the device',
        ),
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
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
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
        'asset_tag?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('A unique tag used to identify this device'),
        'cluster?': type('number.integer | null'),
        'comments?': type('string'),
        'config_context?': type({ '[string]': 'string' }),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        device_role: type('number.integer'),
        device_type: type('number.integer'),
        'display_name?': type('string'),
        'face?': type("'front' | 'rear'"),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'local_context_data?': type('string | null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
          ),
        ).or('null'),
        'parent_device?': NestedDeviceSchema,
        'platform?': type('number.integer | null'),
        'position?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'The lowest-numbered unit occupied by the device',
        ),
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
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        'vc_position?': type('number.integer >= 0 & number.integer <= 255 | null'),
        'vc_priority?': type('number.integer >= 0 & number.integer <= 255 | null'),
        'virtual_chassis?': type('number.integer | null'),
      }),
    )
    .output(DeviceWithConfigContextSchema),
  getDcimDevicesIdGraphs: oc
    .route({
      method: 'GET',
      path: '/dcim/devices/{id}/graphs/',
      tags: ['dcim'],
      description: 'A convenience method for rendering graphs for a particular Device.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .route({
      method: 'GET',
      path: '/dcim/front-port-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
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
        'type__n?': type('string'),
        'devicetype_id__n?': type('string'),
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
  getDcimFrontPortTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/front-port-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        rear_port: type('number.integer'),
        'rear_port_position?': type('number.integer >= 1 & number.integer <= 64'),
        type: type(
          "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
        ),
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
        device_type: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        rear_port: type('number.integer'),
        'rear_port_position?': type('number.integer >= 1 & number.integer <= 64'),
        type: type(
          "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
        ),
      }),
    )
    .output(FrontPortTemplateSchema),
  getDcimFrontPorts: oc
    .route({
      method: 'GET',
      path: '/dcim/front-ports/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'tag?': type('string'),
        'cabled?': type('string'),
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
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'tag__n?': type('string'),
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
  getDcimFrontPortsId: oc
    .route({
      method: 'GET',
      path: '/dcim/front-ports/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimFrontPortsId: oc
    .route({ method: 'PUT', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cable?': NestedCableSchema,
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        rear_port: type('number.integer'),
        'rear_port_position?': type('number.integer >= 1 & number.integer <= 64'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        type: type(
          "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
        ),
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
        'cable?': NestedCableSchema,
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        rear_port: type('number.integer'),
        'rear_port_position?': type('number.integer >= 1 & number.integer <= 64'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        type: type(
          "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
        ),
      }),
    )
    .output(FrontPortSchema),
  getDcimFrontPortsIdTrace: oc
    .route({
      method: 'GET',
      path: '/dcim/front-ports/{id}/trace/',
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
    .output(FrontPortSchema),
  getDcimInterfaceConnections: oc
    .route({ method: 'GET', path: '/dcim/interface-connections/', tags: ['dcim'] })
    .input(
      type({
        'connection_status?': type('string'),
        'site?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'connection_status__n?': type('string'),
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
        results: type(InterfaceConnectionSchema).array(),
      }),
    ),
  getDcimInterfaceTemplates: oc
    .route({
      method: 'GET',
      path: '/dcim/interface-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'mgmt_only?': type('string'),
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
        'type__n?': type('string'),
        'devicetype_id__n?': type('string'),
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
  getDcimInterfaceTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/interface-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: type('number.integer'),
        'mgmt_only?': type('boolean'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        type: type.enumerated(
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
        ),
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
        device_type: type('number.integer'),
        'mgmt_only?': type('boolean'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        type: type.enumerated(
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
        ),
      }),
    )
    .output(InterfaceTemplateSchema),
  getDcimInterfaces: oc
    .route({
      method: 'GET',
      path: '/dcim/interfaces/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'connection_status?': type('string'),
        'type?': type('string'),
        'enabled?': type('string'),
        'mtu?': type('string'),
        'mgmt_only?': type('string'),
        'mode?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'tag?': type('string'),
        'cabled?': type('string'),
        'kind?': type('string'),
        'lag_id?': type('string'),
        'mac_address?': type('string'),
        'vlan_id?': type('string'),
        'vlan?': type('string'),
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
        'connection_status__n?': type('string'),
        'type__n?': type('string'),
        'mtu__n?': type('string'),
        'mtu__lte?': type('string'),
        'mtu__lt?': type('string'),
        'mtu__gte?': type('string'),
        'mtu__gt?': type('string'),
        'mode__n?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'tag__n?': type('string'),
        'lag_id__n?': type('string'),
        'mac_address__n?': type('string'),
        'mac_address__ic?': type('string'),
        'mac_address__nic?': type('string'),
        'mac_address__iew?': type('string'),
        'mac_address__niew?': type('string'),
        'mac_address__isw?': type('string'),
        'mac_address__nisw?': type('string'),
        'mac_address__ie?': type('string'),
        'mac_address__nie?': type('string'),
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
        results: type(DeviceInterfaceSchema).array(),
      }),
    ),
  postDcimInterfaces: oc
    .route({ method: 'POST', path: '/dcim/interfaces/', tags: ['dcim'], successStatus: 201 })
    .input(WritableDeviceInterfaceSchema)
    .output(DeviceInterfaceSchema),
  getDcimInterfacesId: oc
    .route({
      method: 'GET',
      path: '/dcim/interfaces/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DeviceInterfaceSchema),
  putDcimInterfacesId: oc
    .route({ method: 'PUT', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cable?': NestedCableSchema,
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': type('string'),
        'connection_status?': type('false | true'),
        'count_ipaddresses?': type('number.integer'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'enabled?': type('boolean'),
        'lag?': type('number.integer | null'),
        'mac_address?': type('string | null'),
        'mgmt_only?': type('boolean').describe(
          'This interface is used only for out-of-band management',
        ),
        'mode?': type("'access' | 'tagged' | 'tagged-all'"),
        'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'tagged_vlans?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        type: type.enumerated(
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
        ),
        'untagged_vlan?': type('number.integer | null'),
      }),
    )
    .output(DeviceInterfaceSchema),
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
        'cable?': NestedCableSchema,
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': type('string'),
        'connection_status?': type('false | true'),
        'count_ipaddresses?': type('number.integer'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'enabled?': type('boolean'),
        'lag?': type('number.integer | null'),
        'mac_address?': type('string | null'),
        'mgmt_only?': type('boolean').describe(
          'This interface is used only for out-of-band management',
        ),
        'mode?': type("'access' | 'tagged' | 'tagged-all'"),
        'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'tagged_vlans?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        type: type.enumerated(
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
        ),
        'untagged_vlan?': type('number.integer | null'),
      }),
    )
    .output(DeviceInterfaceSchema),
  getDcimInterfacesIdGraphs: oc
    .route({
      method: 'GET',
      path: '/dcim/interfaces/{id}/graphs/',
      tags: ['dcim'],
      description: 'A convenience method for rendering graphs for a particular interface.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DeviceInterfaceSchema),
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
    .output(DeviceInterfaceSchema),
  getDcimInventoryItems: oc
    .route({
      method: 'GET',
      path: '/dcim/inventory-items/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'part_id?': type('string'),
        'asset_tag?': type('string'),
        'discovered?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'tag?': type('string'),
        'parent_id?': type('string'),
        'manufacturer_id?': type('string'),
        'manufacturer?': type('string'),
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
        'part_id__n?': type('string'),
        'part_id__ic?': type('string'),
        'part_id__nic?': type('string'),
        'part_id__iew?': type('string'),
        'part_id__niew?': type('string'),
        'part_id__isw?': type('string'),
        'part_id__nisw?': type('string'),
        'part_id__ie?': type('string'),
        'part_id__nie?': type('string'),
        'asset_tag__n?': type('string'),
        'asset_tag__ic?': type('string'),
        'asset_tag__nic?': type('string'),
        'asset_tag__iew?': type('string'),
        'asset_tag__niew?': type('string'),
        'asset_tag__isw?': type('string'),
        'asset_tag__nisw?': type('string'),
        'asset_tag__ie?': type('string'),
        'asset_tag__nie?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'tag__n?': type('string'),
        'parent_id__n?': type('string'),
        'manufacturer_id__n?': type('string'),
        'manufacturer__n?': type('string'),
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
  getDcimInventoryItemsId: oc
    .route({
      method: 'GET',
      path: '/dcim/inventory-items/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'asset_tag?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('A unique tag used to identify this item'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'discovered?': type('boolean').describe('This item was automatically discovered'),
        'manufacturer?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'parent?': type('number.integer | null'),
        'part_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Manufacturer-assigned part identifier'),
        'serial?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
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
        'asset_tag?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('A unique tag used to identify this item'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'discovered?': type('boolean').describe('This item was automatically discovered'),
        'manufacturer?': type('number.integer | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'parent?': type('number.integer | null'),
        'part_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Manufacturer-assigned part identifier'),
        'serial?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(InventoryItemSchema),
  getDcimManufacturers: oc
    .route({
      method: 'GET',
      path: '/dcim/manufacturers/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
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
  getDcimManufacturersId: oc
    .route({
      method: 'GET',
      path: '/dcim/manufacturers/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'devicetype_count?': type('number.integer'),
        'inventoryitem_count?': type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'platform_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'devicetype_count?': type('number.integer'),
        'inventoryitem_count?': type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'platform_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(ManufacturerSchema),
  getDcimPlatforms: oc
    .route({
      method: 'GET',
      path: '/dcim/platforms/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'napalm_driver?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'napalm_driver__n?': type('string'),
        'napalm_driver__ic?': type('string'),
        'napalm_driver__nic?': type('string'),
        'napalm_driver__iew?': type('string'),
        'napalm_driver__niew?': type('string'),
        'napalm_driver__isw?': type('string'),
        'napalm_driver__nisw?': type('string'),
        'napalm_driver__ie?': type('string'),
        'napalm_driver__nie?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'manufacturer_id__n?': type('string'),
        'manufacturer__n?': type('string'),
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
  getDcimPlatformsId: oc
    .route({
      method: 'GET',
      path: '/dcim/platforms/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'manufacturer?': type('number.integer | null').describe(
          'Optionally limit this platform to devices of a certain manufacturer',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'napalm_args?': type('string | null').describe(
          'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
        ),
        'napalm_driver?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the NAPALM driver to use when interacting with devices'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'manufacturer?': type('number.integer | null').describe(
          'Optionally limit this platform to devices of a certain manufacturer',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'napalm_args?': type('string | null').describe(
          'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
        ),
        'napalm_driver?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The name of the NAPALM driver to use when interacting with devices'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'virtualmachine_count?': type('number.integer'),
      }),
    )
    .output(PlatformSchema),
  getDcimPowerConnections: oc
    .route({ method: 'GET', path: '/dcim/power-connections/', tags: ['dcim'] })
    .input(
      type({
        'name?': type('string'),
        'connection_status?': type('string'),
        'site?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'connection_status__n?': type('string'),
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
  getDcimPowerFeeds: oc
    .route({
      method: 'GET',
      path: '/dcim/power-feeds/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'power_panel_id?': type('string'),
        'rack_id?': type('string'),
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
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'power_panel_id__n?': type('string'),
        'rack_id__n?': type('string'),
        'tag__n?': type('string'),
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
  getDcimPowerFeedsId: oc
    .route({
      method: 'GET',
      path: '/dcim/power-feeds/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimPowerFeedsId: oc
    .route({ method: 'PUT', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amperage?': type('number.integer >= 1 & number.integer <= 32767'),
        'comments?': type('string'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'max_utilization?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum permissible draw (percentage)',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'phase?': type("'single-phase' | 'three-phase'"),
        power_panel: type('number.integer'),
        'rack?': type('number.integer | null'),
        'status?': type("'offline' | 'active' | 'planned' | 'failed'"),
        'supply?': type("'ac' | 'dc'"),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'type?': type("'primary' | 'redundant'"),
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
        'amperage?': type('number.integer >= 1 & number.integer <= 32767'),
        'comments?': type('string'),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'max_utilization?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum permissible draw (percentage)',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'phase?': type("'single-phase' | 'three-phase'"),
        power_panel: type('number.integer'),
        'rack?': type('number.integer | null'),
        'status?': type("'offline' | 'active' | 'planned' | 'failed'"),
        'supply?': type("'ac' | 'dc'"),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'type?': type("'primary' | 'redundant'"),
        'voltage?': type('number.integer >= -32768 & number.integer <= 32767'),
      }),
    )
    .output(PowerFeedSchema),
  getDcimPowerOutletTemplates: oc
    .route({
      method: 'GET',
      path: '/dcim/power-outlet-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'feed_leg?': type('string'),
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
        'type__n?': type('string'),
        'feed_leg__n?': type('string'),
        'devicetype_id__n?': type('string'),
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
  getDcimPowerOutletTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/power-outlet-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: type('number.integer'),
        'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'power_port?': type('number.integer | null'),
        'type?': type.enumerated(
          'iec-60320-c5',
          'iec-60320-c7',
          'iec-60320-c13',
          'iec-60320-c15',
          'iec-60320-c19',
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
          'nema-l21-20r',
          'nema-l21-30r',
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
          'hdot-cx',
        ),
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
        device_type: type('number.integer'),
        'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'power_port?': type('number.integer | null'),
        'type?': type.enumerated(
          'iec-60320-c5',
          'iec-60320-c7',
          'iec-60320-c13',
          'iec-60320-c15',
          'iec-60320-c19',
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
          'nema-l21-20r',
          'nema-l21-30r',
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
          'hdot-cx',
        ),
      }),
    )
    .output(PowerOutletTemplateSchema),
  getDcimPowerOutlets: oc
    .route({
      method: 'GET',
      path: '/dcim/power-outlets/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'feed_leg?': type('string'),
        'description?': type('string'),
        'connection_status?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'tag?': type('string'),
        'type?': type('string'),
        'cabled?': type('string'),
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
        'connection_status__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'tag__n?': type('string'),
        'type__n?': type('string'),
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
  getDcimPowerOutletsId: oc
    .route({
      method: 'GET',
      path: '/dcim/power-outlets/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimPowerOutletsId: oc
    .route({ method: 'PUT', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cable?': NestedCableSchema,
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': type('string'),
        'connection_status?': type('false | true'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'power_port?': type('number.integer | null'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'type?': type
          .enumerated(
            'iec-60320-c5',
            'iec-60320-c7',
            'iec-60320-c13',
            'iec-60320-c15',
            'iec-60320-c19',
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
            'nema-l21-20r',
            'nema-l21-30r',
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
            'hdot-cx',
          )
          .describe('Physical port type'),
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
        'cable?': NestedCableSchema,
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': type('string'),
        'connection_status?': type('false | true'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'feed_leg?': type("'A' | 'B' | 'C'").describe('Phase (for three-phase feeds)'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'power_port?': type('number.integer | null'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'type?': type
          .enumerated(
            'iec-60320-c5',
            'iec-60320-c7',
            'iec-60320-c13',
            'iec-60320-c15',
            'iec-60320-c19',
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
            'nema-l21-20r',
            'nema-l21-30r',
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
            'hdot-cx',
          )
          .describe('Physical port type'),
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
    .route({
      method: 'GET',
      path: '/dcim/power-panels/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'rack_group_id?': type('string'),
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
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'rack_group_id__n?': type('string'),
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
  getDcimPowerPanelsId: oc
    .route({
      method: 'GET',
      path: '/dcim/power-panels/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'powerfeed_count?': type('number.integer'),
        'rack_group?': type('number.integer | null'),
        site: type('number.integer'),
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
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'powerfeed_count?': type('number.integer'),
        'rack_group?': type('number.integer | null'),
        site: type('number.integer'),
      }),
    )
    .output(PowerPanelSchema),
  getDcimPowerPortTemplates: oc
    .route({
      method: 'GET',
      path: '/dcim/power-port-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'maximum_draw?': type('string'),
        'allocated_draw?': type('string'),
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
        'devicetype_id__n?': type('string'),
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
  getDcimPowerPortTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/power-port-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: type('number.integer'),
        'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Maximum power draw (watts)',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'type?': type.enumerated(
          'iec-60320-c6',
          'iec-60320-c8',
          'iec-60320-c14',
          'iec-60320-c16',
          'iec-60320-c20',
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
          'nema-l21-20p',
          'nema-l21-30p',
          'cs6361c',
          'cs6365c',
          'cs8165c',
          'cs8265c',
          'cs8365c',
          'cs8465c',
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
        ),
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
        device_type: type('number.integer'),
        'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Maximum power draw (watts)',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'type?': type.enumerated(
          'iec-60320-c6',
          'iec-60320-c8',
          'iec-60320-c14',
          'iec-60320-c16',
          'iec-60320-c20',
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
          'nema-l21-20p',
          'nema-l21-30p',
          'cs6361c',
          'cs6365c',
          'cs8165c',
          'cs8265c',
          'cs8365c',
          'cs8465c',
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
        ),
      }),
    )
    .output(PowerPortTemplateSchema),
  getDcimPowerPorts: oc
    .route({
      method: 'GET',
      path: '/dcim/power-ports/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'maximum_draw?': type('string'),
        'allocated_draw?': type('string'),
        'description?': type('string'),
        'connection_status?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'tag?': type('string'),
        'type?': type('string'),
        'cabled?': type('string'),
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
        'connection_status__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'tag__n?': type('string'),
        'type__n?': type('string'),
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
  getDcimPowerPortsId: oc
    .route({
      method: 'GET',
      path: '/dcim/power-ports/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimPowerPortsId: oc
    .route({ method: 'PUT', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Allocated power draw (watts)',
        ),
        'cable?': NestedCableSchema,
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': type('string'),
        'connection_status?': type('false | true'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Maximum power draw (watts)',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'type?': type
          .enumerated(
            'iec-60320-c6',
            'iec-60320-c8',
            'iec-60320-c14',
            'iec-60320-c16',
            'iec-60320-c20',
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
            'nema-l21-20p',
            'nema-l21-30p',
            'cs6361c',
            'cs6365c',
            'cs8165c',
            'cs8265c',
            'cs8365c',
            'cs8465c',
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
          )
          .describe('Physical port type'),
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
        'allocated_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Allocated power draw (watts)',
        ),
        'cable?': NestedCableSchema,
        'connected_endpoint?': type({ '[string]': 'string' }).describe(
          '\nReturn the appropriate serializer for the type of connected object.\n',
        ),
        'connected_endpoint_type?': type('string'),
        'connection_status?': type('false | true'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        'maximum_draw?': type('number.integer >= 1 & number.integer <= 32767 | null').describe(
          'Maximum power draw (watts)',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'type?': type
          .enumerated(
            'iec-60320-c6',
            'iec-60320-c8',
            'iec-60320-c14',
            'iec-60320-c16',
            'iec-60320-c20',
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
            'nema-l21-20p',
            'nema-l21-30p',
            'cs6361c',
            'cs6365c',
            'cs8165c',
            'cs8265c',
            'cs8365c',
            'cs8465c',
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
          )
          .describe('Physical port type'),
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
  getDcimRackGroups: oc
    .route({
      method: 'GET',
      path: '/dcim/rack-groups/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'parent_id__n?': type('string'),
        'parent__n?': type('string'),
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
        results: type(RackGroupSchema).array(),
      }),
    ),
  postDcimRackGroups: oc
    .route({ method: 'POST', path: '/dcim/rack-groups/', tags: ['dcim'], successStatus: 201 })
    .input(WritableRackGroupSchema)
    .output(RackGroupSchema),
  getDcimRackGroupsId: oc
    .route({
      method: 'GET',
      path: '/dcim/rack-groups/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RackGroupSchema),
  putDcimRackGroupsId: oc
    .route({ method: 'PUT', path: '/dcim/rack-groups/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'parent?': type('number.integer | null'),
        'rack_count?': type('number.integer'),
        site: type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(RackGroupSchema),
  deleteDcimRackGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/dcim/rack-groups/{id}/',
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
  patchDcimRackGroupsId: oc
    .route({ method: 'PATCH', path: '/dcim/rack-groups/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'parent?': type('number.integer | null'),
        'rack_count?': type('number.integer'),
        site: type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(RackGroupSchema),
  getDcimRackReservations: oc
    .route({
      method: 'GET',
      path: '/dcim/rack-reservations/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'created?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'q?': type('string'),
        'rack_id?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'group_id?': type('string'),
        'group?': type('string'),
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
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'rack_id__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'group_id__n?': type('string'),
        'group__n?': type('string'),
        'user_id__n?': type('string'),
        'user__n?': type('string'),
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
  getDcimRackReservationsId: oc
    .route({
      method: 'GET',
      path: '/dcim/rack-reservations/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        description: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        rack: type('number.integer'),
        'tenant?': type('number.integer | null'),
        units: type('number.integer >= 0 & number.integer <= 32767').array(),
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        description: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        rack: type('number.integer'),
        'tenant?': type('number.integer | null'),
        units: type('number.integer >= 0 & number.integer <= 32767').array(),
        user: type('number.integer'),
      }),
    )
    .output(RackReservationSchema),
  getDcimRackRoles: oc
    .route({
      method: 'GET',
      path: '/dcim/rack-roles/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'color?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'color__n?': type('string'),
        'color__ic?': type('string'),
        'color__nic?': type('string'),
        'color__iew?': type('string'),
        'color__niew?': type('string'),
        'color__isw?': type('string'),
        'color__nisw?': type('string'),
        'color__ie?': type('string'),
        'color__nie?': type('string'),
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
  getDcimRackRolesId: oc
    .route({
      method: 'GET',
      path: '/dcim/rack-roles/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'rack_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'rack_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(RackRoleSchema),
  getDcimRacks: oc
    .route({
      method: 'GET',
      path: '/dcim/racks/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'facility_id?': type('string'),
        'asset_tag?': type('string'),
        'type?': type('string'),
        'width?': type('string'),
        'u_height?': type('string'),
        'desc_units?': type('string'),
        'outer_width?': type('string'),
        'outer_depth?': type('string'),
        'outer_unit?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'group_id?': type('string'),
        'group?': type('string'),
        'status?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'serial?': type('string'),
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
        'facility_id__n?': type('string'),
        'facility_id__ic?': type('string'),
        'facility_id__nic?': type('string'),
        'facility_id__iew?': type('string'),
        'facility_id__niew?': type('string'),
        'facility_id__isw?': type('string'),
        'facility_id__nisw?': type('string'),
        'facility_id__ie?': type('string'),
        'facility_id__nie?': type('string'),
        'asset_tag__n?': type('string'),
        'asset_tag__ic?': type('string'),
        'asset_tag__nic?': type('string'),
        'asset_tag__iew?': type('string'),
        'asset_tag__niew?': type('string'),
        'asset_tag__isw?': type('string'),
        'asset_tag__nisw?': type('string'),
        'asset_tag__ie?': type('string'),
        'asset_tag__nie?': type('string'),
        'type__n?': type('string'),
        'width__n?': type('string'),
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
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'group_id__n?': type('string'),
        'group__n?': type('string'),
        'status__n?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'tag__n?': type('string'),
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
  getDcimRacksId: oc
    .route({
      method: 'GET',
      path: '/dcim/racks/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'desc_units?': type('boolean').describe('Units are numbered top-to-bottom'),
        'device_count?': type('number.integer'),
        'display_name?': type('string'),
        'facility_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('Locally-assigned identifier'),
        'group?': type('number.integer | null').describe('Assigned group'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        'type?': type(
          "'2-post-frame' | '4-post-frame' | '4-post-cabinet' | 'wall-frame' | 'wall-cabinet'",
        ),
        'u_height?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Height in rack units',
        ),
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
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'desc_units?': type('boolean').describe('Units are numbered top-to-bottom'),
        'device_count?': type('number.integer'),
        'display_name?': type('string'),
        'facility_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('Locally-assigned identifier'),
        'group?': type('number.integer | null').describe('Assigned group'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        'type?': type(
          "'2-post-frame' | '4-post-frame' | '4-post-cabinet' | 'wall-frame' | 'wall-cabinet'",
        ),
        'u_height?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Height in rack units',
        ),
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
    .route({
      method: 'GET',
      path: '/dcim/rear-port-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'positions?': type('string'),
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
        'type__n?': type('string'),
        'positions__n?': type('string'),
        'positions__lte?': type('string'),
        'positions__lt?': type('string'),
        'positions__gte?': type('string'),
        'positions__gt?': type('string'),
        'devicetype_id__n?': type('string'),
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
  getDcimRearPortTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/rear-port-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'positions?': type('number.integer >= 1 & number.integer <= 64'),
        type: type(
          "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
        ),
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
        device_type: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'positions?': type('number.integer >= 1 & number.integer <= 64'),
        type: type(
          "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
        ),
      }),
    )
    .output(RearPortTemplateSchema),
  getDcimRearPorts: oc
    .route({
      method: 'GET',
      path: '/dcim/rear-ports/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'type?': type('string'),
        'positions?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'tag?': type('string'),
        'cabled?': type('string'),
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
        'type__n?': type('string'),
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
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'tag__n?': type('string'),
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
  getDcimRearPortsId: oc
    .route({
      method: 'GET',
      path: '/dcim/rear-ports/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimRearPortsId: oc
    .route({ method: 'PUT', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cable?': NestedCableSchema,
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'positions?': type('number.integer >= 1 & number.integer <= 64'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        type: type(
          "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
        ),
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
        'cable?': NestedCableSchema,
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        device: type('number.integer'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'positions?': type('number.integer >= 1 & number.integer <= 64'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        type: type(
          "'8p8c' | '110-punch' | 'bnc' | 'mrj21' | 'fc' | 'lc' | 'lc-apc' | 'lsh' | 'lsh-apc' | 'mpo' | 'mtrj' | 'sc' | 'sc-apc' | 'st'",
        ),
      }),
    )
    .output(RearPortSchema),
  getDcimRearPortsIdTrace: oc
    .route({
      method: 'GET',
      path: '/dcim/rear-ports/{id}/trace/',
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
    .output(RearPortSchema),
  getDcimRegions: oc
    .route({
      method: 'GET',
      path: '/dcim/regions/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'parent_id__n?': type('string'),
        'parent__n?': type('string'),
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
  getDcimRegionsId: oc
    .route({
      method: 'GET',
      path: '/dcim/regions/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'parent?': type('number.integer | null'),
        'site_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'parent?': type('number.integer | null'),
        'site_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(RegionSchema),
  getDcimSites: oc
    .route({
      method: 'GET',
      path: '/dcim/sites/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'facility?': type('string'),
        'asn?': type('string'),
        'latitude?': type('string'),
        'longitude?': type('string'),
        'contact_name?': type('string'),
        'contact_phone?': type('string'),
        'contact_email?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'status?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'facility__n?': type('string'),
        'facility__ic?': type('string'),
        'facility__nic?': type('string'),
        'facility__iew?': type('string'),
        'facility__niew?': type('string'),
        'facility__isw?': type('string'),
        'facility__nisw?': type('string'),
        'facility__ie?': type('string'),
        'facility__nie?': type('string'),
        'asn__n?': type('string'),
        'asn__lte?': type('string'),
        'asn__lt?': type('string'),
        'asn__gte?': type('string'),
        'asn__gt?': type('string'),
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
        'contact_name__n?': type('string'),
        'contact_name__ic?': type('string'),
        'contact_name__nic?': type('string'),
        'contact_name__iew?': type('string'),
        'contact_name__niew?': type('string'),
        'contact_name__isw?': type('string'),
        'contact_name__nisw?': type('string'),
        'contact_name__ie?': type('string'),
        'contact_name__nie?': type('string'),
        'contact_phone__n?': type('string'),
        'contact_phone__ic?': type('string'),
        'contact_phone__nic?': type('string'),
        'contact_phone__iew?': type('string'),
        'contact_phone__niew?': type('string'),
        'contact_phone__isw?': type('string'),
        'contact_phone__nisw?': type('string'),
        'contact_phone__ie?': type('string'),
        'contact_phone__nie?': type('string'),
        'contact_email__n?': type('string'),
        'contact_email__ic?': type('string'),
        'contact_email__nic?': type('string'),
        'contact_email__iew?': type('string'),
        'contact_email__niew?': type('string'),
        'contact_email__isw?': type('string'),
        'contact_email__nisw?': type('string'),
        'contact_email__ie?': type('string'),
        'contact_email__nie?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'status__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'tag__n?': type('string'),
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
  getDcimSitesId: oc
    .route({
      method: 'GET',
      path: '/dcim/sites/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'asn?': type('number.integer >= 1 & number.integer <= 4294967295 | null').describe(
          '32-bit autonomous system number',
        ),
        'circuit_count?': type('number.integer'),
        'comments?': type('string'),
        'contact_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'contact_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'contact_phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'facility?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Local facility ID or description'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'latitude?': type('string | null').describe('GPS coordinate (latitude)'),
        'longitude?': type('string | null').describe('GPS coordinate (longitude)'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'status?': type("'active' | 'planned' | 'retired'"),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        'time_zone?': type('string'),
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
        'asn?': type('number.integer >= 1 & number.integer <= 4294967295 | null').describe(
          '32-bit autonomous system number',
        ),
        'circuit_count?': type('number.integer'),
        'comments?': type('string'),
        'contact_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'contact_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'contact_phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'facility?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Local facility ID or description'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'latitude?': type('string | null').describe('GPS coordinate (latitude)'),
        'longitude?': type('string | null').describe('GPS coordinate (longitude)'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'status?': type("'active' | 'planned' | 'retired'"),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        'time_zone?': type('string'),
        'virtualmachine_count?': type('number.integer'),
        'vlan_count?': type('number.integer'),
      }),
    )
    .output(SiteSchema),
  getDcimSitesIdGraphs: oc
    .route({
      method: 'GET',
      path: '/dcim/sites/{id}/graphs/',
      tags: ['dcim'],
      description: 'A convenience method for rendering graphs for a particular site.',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SiteSchema),
  getDcimVirtualChassis: oc
    .route({
      method: 'GET',
      path: '/dcim/virtual-chassis/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'domain?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'tag?': type('string'),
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
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'tag__n?': type('string'),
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
  getDcimVirtualChassisId: oc
    .route({
      method: 'GET',
      path: '/dcim/virtual-chassis/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        'domain?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        master: type('number.integer'),
        'member_count?': type('number.integer'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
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
        'domain?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        master: type('number.integer'),
        'member_count?': type('number.integer'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(VirtualChassisSchema),
  getExtrasCustomFieldChoices: oc.route({
    method: 'GET',
    path: '/extras/_custom_field_choices/',
    tags: ['extras'],
  }),
  getExtrasCustomFieldChoicesId: oc
    .route({ method: 'GET', path: '/extras/_custom_field_choices/{id}/', tags: ['extras'] })
    .input(type({ id: type('string') })),
  getExtrasConfigContexts: oc
    .route({
      method: 'GET',
      path: '/extras/config-contexts/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'is_active?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'platform_id?': type('string'),
        'platform?': type('string'),
        'cluster_group_id?': type('string'),
        'cluster_group?': type('string'),
        'cluster_id?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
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
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'platform_id__n?': type('string'),
        'platform__n?': type('string'),
        'cluster_group_id__n?': type('string'),
        'cluster_group__n?': type('string'),
        'cluster_id__n?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'tag__n?': type('string'),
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
  getExtrasConfigContextsId: oc
    .route({
      method: 'GET',
      path: '/extras/config-contexts/{id}/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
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
        'clusters?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        data: type('string'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'is_active?': type('boolean'),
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
        'sites?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(type('string').and(/^[-a-zA-Z0-9_]+$/))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'tenant_groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tenants?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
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
        'clusters?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        data: type('string'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'is_active?': type('boolean'),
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
        'sites?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(type('string').and(/^[-a-zA-Z0-9_]+$/))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'tenant_groups?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tenants?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'weight?': type('number.integer >= 0 & number.integer <= 32767'),
      }),
    )
    .output(ConfigContextSchema),
  getExtrasExportTemplates: oc
    .route({
      method: 'GET',
      path: '/extras/export-templates/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'content_type?': type('string'),
        'name?': type('string'),
        'template_language?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'content_type__n?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'template_language__n?': type('string'),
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
    .input(WritableExportTemplateSchema)
    .output(ExportTemplateSchema),
  getExtrasExportTemplatesId: oc
    .route({
      method: 'GET',
      path: '/extras/export-templates/{id}/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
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
        content_type: type('string'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'file_extension?': type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe('Extension to append to the rendered filename'),
        'mime_type?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Defaults to <code>text/plain</code>'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        template_code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          ),
        'template_language?': type("'django' | 'jinja2'"),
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
        content_type: type('string'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'file_extension?': type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe('Extension to append to the rendered filename'),
        'mime_type?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Defaults to <code>text/plain</code>'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        template_code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          ),
        'template_language?': type("'django' | 'jinja2'"),
      }),
    )
    .output(ExportTemplateSchema),
  getExtrasGraphs: oc
    .route({
      method: 'GET',
      path: '/extras/graphs/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'type?': type('string'),
        'name?': type('string'),
        'template_language?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'type__n?': type('string'),
        'name__n?': type('string'),
        'name__ic?': type('string'),
        'name__nic?': type('string'),
        'name__iew?': type('string'),
        'name__niew?': type('string'),
        'name__isw?': type('string'),
        'name__nisw?': type('string'),
        'name__ie?': type('string'),
        'name__nie?': type('string'),
        'template_language__n?': type('string'),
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
        results: type(GraphSchema).array(),
      }),
    ),
  postExtrasGraphs: oc
    .route({ method: 'POST', path: '/extras/graphs/', tags: ['extras'], successStatus: 201 })
    .input(GraphSchema)
    .output(GraphSchema),
  getExtrasGraphsId: oc
    .route({
      method: 'GET',
      path: '/extras/graphs/{id}/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GraphSchema),
  putExtrasGraphsId: oc
    .route({ method: 'PUT', path: '/extras/graphs/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'link?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        source: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        'template_language?': type("'django' | 'jinja2'"),
        type: type('string'),
        'weight?': type('number.integer >= 0 & number.integer <= 32767'),
      }),
    )
    .output(GraphSchema),
  deleteExtrasGraphsId: oc
    .route({ method: 'DELETE', path: '/extras/graphs/{id}/', tags: ['extras'], successStatus: 204 })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchExtrasGraphsId: oc
    .route({ method: 'PATCH', path: '/extras/graphs/{id}/', tags: ['extras'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'link?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        source: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        'template_language?': type("'django' | 'jinja2'"),
        type: type('string'),
        'weight?': type('number.integer >= 0 & number.integer <= 32767'),
      }),
    )
    .output(GraphSchema),
  getExtrasImageAttachments: oc
    .route({
      method: 'GET',
      path: '/extras/image-attachments/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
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
  getExtrasImageAttachmentsId: oc
    .route({
      method: 'GET',
      path: '/extras/image-attachments/{id}/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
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
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'image?': type('string.url'),
        image_height: type('number.integer >= 0 & number.integer <= 32767'),
        image_width: type('number.integer >= 0 & number.integer <= 32767'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        object_id: type('number.integer >= 0 & number.integer <= 2147483647'),
        'parent?': type({ '[string]': 'string' }),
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
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'image?': type('string.url'),
        image_height: type('number.integer >= 0 & number.integer <= 32767'),
        image_width: type('number.integer >= 0 & number.integer <= 32767'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        object_id: type('number.integer >= 0 & number.integer <= 2147483647'),
        'parent?': type({ '[string]': 'string' }),
      }),
    )
    .output(ImageAttachmentSchema),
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
        'changed_object_type?': type('string'),
        'changed_object_id?': type('string'),
        'object_repr?': type('string'),
        'q?': type('string'),
        'time?': type('string'),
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
        'action__n?': type('string'),
        'changed_object_type__n?': type('string'),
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
        'Run a Report and create a new ReportResult, overwriting any previous result for the Report.',
      successStatus: 201,
    })
    .input(type({ id: type('string') })),
  getExtrasScripts: oc.route({ method: 'GET', path: '/extras/scripts/', tags: ['extras'] }),
  getExtrasScriptsId: oc
    .route({ method: 'GET', path: '/extras/scripts/{id}/', tags: ['extras'] })
    .input(type({ id: type('string') })),
  getExtrasTags: oc
    .route({
      method: 'GET',
      path: '/extras/tags/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'color?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'color__n?': type('string'),
        'color__ic?': type('string'),
        'color__nic?': type('string'),
        'color__iew?': type('string'),
        'color__niew?': type('string'),
        'color__isw?': type('string'),
        'color__nisw?': type('string'),
        'color__ie?': type('string'),
        'color__nie?': type('string'),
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
  getExtrasTagsId: oc
    .route({
      method: 'GET',
      path: '/extras/tags/{id}/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tagged_items?': type('number.integer'),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'tagged_items?': type('number.integer'),
      }),
    )
    .output(TagSchema),
  getIpamAggregates: oc
    .route({
      method: 'GET',
      path: '/ipam/aggregates/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'date_added?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'family?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'prefix?': type('string'),
        'rir_id?': type('string'),
        'rir?': type('string'),
        'tag?': type('string'),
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
        'rir_id__n?': type('string'),
        'rir__n?': type('string'),
        'tag__n?': type('string'),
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
  getIpamAggregatesId: oc
    .route({
      method: 'GET',
      path: '/ipam/aggregates/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'date_added?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'family?': type('string'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        prefix: type('string'),
        rir: type('number.integer'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'date_added?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'family?': type('string'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        prefix: type('string'),
        rir: type('number.integer'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(AggregateSchema),
  getIpamIpAddresses: oc
    .route({
      method: 'GET',
      path: '/ipam/ip-addresses/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'dns_name?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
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
        'device?': type('string'),
        'device_id?': type('string'),
        'virtual_machine_id?': type('string'),
        'virtual_machine?': type('string'),
        'interface?': type('string'),
        'interface_id?': type('string'),
        'assigned_to_interface?': type('string'),
        'status?': type('string'),
        'role?': type('string'),
        'tag?': type('string'),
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
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'vrf_id__n?': type('string'),
        'vrf__n?': type('string'),
        'virtual_machine_id__n?': type('string'),
        'virtual_machine__n?': type('string'),
        'interface__n?': type('string'),
        'interface_id__n?': type('string'),
        'status__n?': type('string'),
        'role__n?': type('string'),
        'tag__n?': type('string'),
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
  getIpamIpAddressesId: oc
    .route({
      method: 'GET',
      path: '/ipam/ip-addresses/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'dns_name?': type('string')
          .and(/^[0-9A-Za-z._-]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Hostname or FQDN (not case-sensitive)'),
        'family?': type('string'),
        'interface?': type('number.integer | null'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'nat_inside?': type('number.integer | null').describe(
          'The IP for which this address is the "outside" IP',
        ),
        nat_outside: type('number.integer'),
        'role?': type(
          "'loopback' | 'secondary' | 'anycast' | 'vip' | 'vrrp' | 'hsrp' | 'glbp' | 'carp'",
        ).describe('The functional role of this IP'),
        'status?': type("'active' | 'reserved' | 'deprecated' | 'dhcp'").describe(
          'The operational status of this IP',
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'dns_name?': type('string')
          .and(/^[0-9A-Za-z._-]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Hostname or FQDN (not case-sensitive)'),
        'family?': type('string'),
        'interface?': type('number.integer | null'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'nat_inside?': type('number.integer | null').describe(
          'The IP for which this address is the "outside" IP',
        ),
        nat_outside: type('number.integer'),
        'role?': type(
          "'loopback' | 'secondary' | 'anycast' | 'vip' | 'vrrp' | 'hsrp' | 'glbp' | 'carp'",
        ).describe('The functional role of this IP'),
        'status?': type("'active' | 'reserved' | 'deprecated' | 'dhcp'").describe(
          'The operational status of this IP',
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        'vrf?': type('number.integer | null'),
      }),
    )
    .output(IPAddressSchema),
  getIpamPrefixes: oc
    .route({
      method: 'GET',
      path: '/ipam/prefixes/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'is_pool?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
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
        'mask_length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'vrf_id?': type('string'),
        'vrf?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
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
        'tag?': type('string'),
        'id__n?': type('string'),
        'id__lte?': type('string'),
        'id__lt?': type('string'),
        'id__gte?': type('string'),
        'id__gt?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'vrf_id__n?': type('string'),
        'vrf__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'vlan_id__n?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'status__n?': type('string'),
        'tag__n?': type('string'),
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
  getIpamPrefixesId: oc
    .route({
      method: 'GET',
      path: '/ipam/prefixes/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'family?': type('string'),
        'is_pool?': type('boolean').describe(
          'All IP addresses within this prefix are considered usable',
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        prefix: type('string').describe('IPv4 or IPv6 network with mask'),
        'role?': type('number.integer | null').describe('The primary function of this prefix'),
        'site?': type('number.integer | null'),
        'status?': type("'container' | 'active' | 'reserved' | 'deprecated'").describe(
          'Operational status of this prefix',
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'family?': type('string'),
        'is_pool?': type('boolean').describe(
          'All IP addresses within this prefix are considered usable',
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        prefix: type('string').describe('IPv4 or IPv6 network with mask'),
        'role?': type('number.integer | null').describe('The primary function of this prefix'),
        'site?': type('number.integer | null'),
        'status?': type("'container' | 'active' | 'reserved' | 'deprecated'").describe(
          'Operational status of this prefix',
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        'vlan?': type('number.integer | null'),
        'vrf?': type('number.integer | null'),
      }),
    )
    .output(PrefixSchema),
  getIpamPrefixesIdAvailableIps: oc
    .route({
      method: 'GET',
      path: '/ipam/prefixes/{id}/available-ips/',
      tags: ['ipam'],
      description:
        'A convenience method for returning available IP addresses within a prefix. By default, the number of IPs\nreturned will be equivalent to PAGINATE_COUNT. An arbitrary limit (up to MAX_PAGE_SIZE, if set) may be passed,\nhowever results will not be paginated.\n\nThe advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
    })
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
      description:
        'A convenience method for returning available IP addresses within a prefix. By default, the number of IPs\nreturned will be equivalent to PAGINATE_COUNT. An arbitrary limit (up to MAX_PAGE_SIZE, if set) may be passed,\nhowever results will not be paginated.\n\nThe advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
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
    .output(type(AvailableIPSchema).array()),
  getIpamPrefixesIdAvailablePrefixes: oc
    .route({
      method: 'GET',
      path: '/ipam/prefixes/{id}/available-prefixes/',
      tags: ['ipam'],
      summary: 'A convenience method for returning available child prefixes within a parent.',
      description:
        'The advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
    })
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
      summary: 'A convenience method for returning available child prefixes within a parent.',
      description:
        'The advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
      successStatus: 201,
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'family?': type('string'),
        'is_pool?': type('boolean').describe(
          'All IP addresses within this prefix are considered usable',
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        prefix: type('string').describe('IPv4 or IPv6 network with mask'),
        'role?': type('number.integer | null').describe('The primary function of this prefix'),
        'site?': type('number.integer | null'),
        'status?': type("'container' | 'active' | 'reserved' | 'deprecated'").describe(
          'Operational status of this prefix',
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        'vlan?': type('number.integer | null'),
        'vrf?': type('number.integer | null'),
      }),
    )
    .output(type(AvailablePrefixSchema).array()),
  getIpamRirs: oc
    .route({
      method: 'GET',
      path: '/ipam/rirs/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'is_private?': type('string'),
        'description?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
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
  getIpamRirsId: oc
    .route({
      method: 'GET',
      path: '/ipam/rirs/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'is_private?': type('boolean').describe(
          'IP space managed by this RIR is considered private',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'is_private?': type('boolean').describe(
          'IP space managed by this RIR is considered private',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(RIRSchema),
  getIpamRoles: oc
    .route({
      method: 'GET',
      path: '/ipam/roles/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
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
  getIpamRolesId: oc
    .route({
      method: 'GET',
      path: '/ipam/roles/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'prefix_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'prefix_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'vlan_count?': type('number.integer'),
        'weight?': type('number.integer >= 0 & number.integer <= 32767'),
      }),
    )
    .output(RoleSchema),
  getIpamServices: oc
    .route({
      method: 'GET',
      path: '/ipam/services/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'protocol?': type('string'),
        'port?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
        'virtual_machine_id?': type('string'),
        'virtual_machine?': type('string'),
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
        'protocol__n?': type('string'),
        'port__n?': type('string'),
        'port__lte?': type('string'),
        'port__lt?': type('string'),
        'port__gte?': type('string'),
        'port__gt?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'virtual_machine_id__n?': type('string'),
        'virtual_machine__n?': type('string'),
        'tag__n?': type('string'),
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
  getIpamServicesId: oc
    .route({
      method: 'GET',
      path: '/ipam/services/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device?': type('number.integer | null'),
        'ipaddresses?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
        port: type('number.integer >= 1 & number.integer <= 65535'),
        protocol: type("'tcp' | 'udp'"),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device?': type('number.integer | null'),
        'ipaddresses?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
        port: type('number.integer >= 1 & number.integer <= 65535'),
        protocol: type("'tcp' | 'udp'"),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'virtual_machine?': type('number.integer | null'),
      }),
    )
    .output(ServiceSchema),
  getIpamVlanGroups: oc
    .route({
      method: 'GET',
      path: '/ipam/vlan-groups/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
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
    .input(WritableVLANGroupSchema)
    .output(VLANGroupSchema),
  getIpamVlanGroupsId: oc
    .route({
      method: 'GET',
      path: '/ipam/vlan-groups/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'site?': type('number.integer | null'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'site?': type('number.integer | null'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'vlan_count?': type('number.integer'),
      }),
    )
    .output(VLANGroupSchema),
  getIpamVlans: oc
    .route({
      method: 'GET',
      path: '/ipam/vlans/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'vid?': type('string'),
        'name?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'group_id?': type('string'),
        'group?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'status?': type('string'),
        'tag?': type('string'),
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
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'group_id__n?': type('string'),
        'group__n?': type('string'),
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'status__n?': type('string'),
        'tag__n?': type('string'),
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
  getIpamVlansId: oc
    .route({
      method: 'GET',
      path: '/ipam/vlans/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display_name?': type('string'),
        'group?': type('number.integer | null'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'prefix_count?': type('number.integer'),
        'role?': type('number.integer | null'),
        'site?': type('number.integer | null'),
        'status?': type("'active' | 'reserved' | 'deprecated'"),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display_name?': type('string'),
        'group?': type('number.integer | null'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'prefix_count?': type('number.integer'),
        'role?': type('number.integer | null'),
        'site?': type('number.integer | null'),
        'status?': type("'active' | 'reserved' | 'deprecated'"),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        vid: type('number.integer >= 1 & number.integer <= 4094'),
      }),
    )
    .output(VLANSchema),
  getIpamVrfs: oc
    .route({
      method: 'GET',
      path: '/ipam/vrfs/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'rd?': type('string'),
        'enforce_unique?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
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
        'rd__n?': type('string'),
        'rd__ic?': type('string'),
        'rd__nic?': type('string'),
        'rd__iew?': type('string'),
        'rd__niew?': type('string'),
        'rd__isw?': type('string'),
        'rd__nisw?': type('string'),
        'rd__ie?': type('string'),
        'rd__nie?': type('string'),
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'tag__n?': type('string'),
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
  getIpamVrfsId: oc
    .route({
      method: 'GET',
      path: '/ipam/vrfs/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display_name?': type('string'),
        'enforce_unique?': type('boolean').describe(
          'Prevent duplicate prefixes/IP addresses within this VRF',
        ),
        'ipaddress_count?': type('number.integer'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'prefix_count?': type('number.integer'),
        'rd?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
          ),
        )
          .or('null')
          .describe('Unique route distinguisher (as defined in RFC 4364)'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'display_name?': type('string'),
        'enforce_unique?': type('boolean').describe(
          'Prevent duplicate prefixes/IP addresses within this VRF',
        ),
        'ipaddress_count?': type('number.integer'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'prefix_count?': type('number.integer'),
        'rd?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
          ),
        )
          .or('null')
          .describe('Unique route distinguisher (as defined in RFC 4364)'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
      }),
    )
    .output(VRFSchema),
  getSecretsGenerateRsaKeyPair: oc.route({
    method: 'GET',
    path: '/secrets/generate-rsa-key-pair/',
    tags: ['secrets'],
    summary:
      'This endpoint can be used to generate a new RSA key pair. The keys are returned in PEM format.',
    description:
      '{\n        "public_key": "<public key>",\n        "private_key": "<private key>"\n    }',
  }),
  postSecretsGetSessionKey: oc.route({
    method: 'POST',
    path: '/secrets/get-session-key/',
    tags: ['secrets'],
    description:
      'Retrieve a temporary session key to use for encrypting and decrypting secrets via the API. The user\'s private RSA\nkey is POSTed with the name `private_key`. An example:\n\n    curl -v -X POST -H "Authorization: Token <token>" -H "Accept: application/json; indent=4" \\\n    --data-urlencode "private_key@<filename>" https://netbox/api/secrets/get-session-key/\n\nThis request will yield a base64-encoded session key to be included in an `X-Session-Key` header in future requests:\n\n    {\n        "session_key": "+8t4SI6XikgVmB5+/urhozx9O5qCQANyOk1MNe6taRf="\n    }\n\nThis endpoint accepts one optional parameter: `preserve_key`. If True and a session key exists, the existing session\nkey will be returned instead of a new one.',
    successStatus: 201,
  }),
  getSecretsSecretRoles: oc
    .route({
      method: 'GET',
      path: '/secrets/secret-roles/',
      tags: ['secrets'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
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
        results: type(SecretRoleSchema).array(),
      }),
    ),
  postSecretsSecretRoles: oc
    .route({
      method: 'POST',
      path: '/secrets/secret-roles/',
      tags: ['secrets'],
      successStatus: 201,
    })
    .input(SecretRoleSchema)
    .output(SecretRoleSchema),
  getSecretsSecretRolesId: oc
    .route({
      method: 'GET',
      path: '/secrets/secret-roles/{id}/',
      tags: ['secrets'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SecretRoleSchema),
  putSecretsSecretRolesId: oc
    .route({ method: 'PUT', path: '/secrets/secret-roles/{id}/', tags: ['secrets'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'secret_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(SecretRoleSchema),
  deleteSecretsSecretRolesId: oc
    .route({
      method: 'DELETE',
      path: '/secrets/secret-roles/{id}/',
      tags: ['secrets'],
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
  patchSecretsSecretRolesId: oc
    .route({ method: 'PATCH', path: '/secrets/secret-roles/{id}/', tags: ['secrets'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'secret_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(SecretRoleSchema),
  getSecretsSecrets: oc
    .route({ method: 'GET', path: '/secrets/secrets/', tags: ['secrets'] })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'device_id?': type('string'),
        'device?': type('string'),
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
        'role_id__n?': type('string'),
        'role__n?': type('string'),
        'device_id__n?': type('string'),
        'device__n?': type('string'),
        'tag__n?': type('string'),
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
        results: type(SecretSchema).array(),
      }),
    ),
  postSecretsSecrets: oc
    .route({ method: 'POST', path: '/secrets/secrets/', tags: ['secrets'], successStatus: 201 })
    .input(WritableSecretSchema)
    .output(SecretSchema),
  getSecretsSecretsId: oc
    .route({ method: 'GET', path: '/secrets/secrets/{id}/', tags: ['secrets'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SecretSchema),
  putSecretsSecretsId: oc
    .route({ method: 'PUT', path: '/secrets/secrets/{id}/', tags: ['secrets'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        device: type('number.integer'),
        'hash?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        plaintext: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        role: type('number.integer'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(SecretSchema),
  deleteSecretsSecretsId: oc
    .route({
      method: 'DELETE',
      path: '/secrets/secrets/{id}/',
      tags: ['secrets'],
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
  patchSecretsSecretsId: oc
    .route({ method: 'PATCH', path: '/secrets/secrets/{id}/', tags: ['secrets'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        device: type('number.integer'),
        'hash?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        plaintext: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        role: type('number.integer'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      }),
    )
    .output(SecretSchema),
  getTenancyTenantGroups: oc
    .route({
      method: 'GET',
      path: '/tenancy/tenant-groups/',
      tags: ['tenancy'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
        'q?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
        'parent_id__n?': type('string'),
        'parent__n?': type('string'),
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
  getTenancyTenantGroupsId: oc
    .route({
      method: 'GET',
      path: '/tenancy/tenant-groups/{id}/',
      tags: ['tenancy'],
      description: 'Call to super to allow for caching',
    })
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'parent?': type('number.integer | null'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tenant_count?': type('number.integer'),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'parent?': type('number.integer | null'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tenant_count?': type('number.integer'),
      }),
    )
    .output(TenantGroupSchema),
  getTenancyTenants: oc
    .route({
      method: 'GET',
      path: '/tenancy/tenants/',
      tags: ['tenancy'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'group_id?': type('string'),
        'group?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'group_id__n?': type('string'),
        'group__n?': type('string'),
        'tag__n?': type('string'),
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
  getTenancyTenantsId: oc
    .route({
      method: 'GET',
      path: '/tenancy/tenants/{id}/',
      tags: ['tenancy'],
      description: 'Call to super to allow for caching',
    })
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
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'group?': type('number.integer | null'),
        'ipaddress_count?': type('number.integer'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
        'prefix_count?': type('number.integer'),
        'rack_count?': type('number.integer'),
        'site_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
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
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'device_count?': type('number.integer'),
        'group?': type('number.integer | null'),
        'ipaddress_count?': type('number.integer'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
        'prefix_count?': type('number.integer'),
        'rack_count?': type('number.integer'),
        'site_count?': type('number.integer'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'virtualmachine_count?': type('number.integer'),
        'vlan_count?': type('number.integer'),
        'vrf_count?': type('number.integer'),
      }),
    )
    .output(TenantSchema),
  getVirtualizationClusterGroups: oc
    .route({
      method: 'GET',
      path: '/virtualization/cluster-groups/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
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
  getVirtualizationClusterGroupsId: oc
    .route({
      method: 'GET',
      path: '/virtualization/cluster-groups/{id}/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(ClusterGroupSchema),
  getVirtualizationClusterTypes: oc
    .route({
      method: 'GET',
      path: '/virtualization/cluster-types/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'slug?': type('string'),
        'description?': type('string'),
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
        'slug__n?': type('string'),
        'slug__ic?': type('string'),
        'slug__nic?': type('string'),
        'slug__iew?': type('string'),
        'slug__niew?': type('string'),
        'slug__isw?': type('string'),
        'slug__nisw?': type('string'),
        'slug__ie?': type('string'),
        'slug__nie?': type('string'),
        'description__n?': type('string'),
        'description__ic?': type('string'),
        'description__nic?': type('string'),
        'description__iew?': type('string'),
        'description__niew?': type('string'),
        'description__isw?': type('string'),
        'description__nisw?': type('string'),
        'description__ie?': type('string'),
        'description__nie?': type('string'),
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
  getVirtualizationClusterTypesId: oc
    .route({
      method: 'GET',
      path: '/virtualization/cluster-types/{id}/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(ClusterTypeSchema),
  getVirtualizationClusters: oc
    .route({
      method: 'GET',
      path: '/virtualization/clusters/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'group_id?': type('string'),
        'group?': type('string'),
        'type_id?': type('string'),
        'type?': type('string'),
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
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
        'group_id__n?': type('string'),
        'group__n?': type('string'),
        'type_id__n?': type('string'),
        'type__n?': type('string'),
        'tag__n?': type('string'),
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
  getVirtualizationClustersId: oc
    .route({
      method: 'GET',
      path: '/virtualization/clusters/{id}/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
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
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'device_count?': type('number.integer'),
        'group?': type('number.integer | null'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'site?': type('number.integer | null'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        type: type('number.integer'),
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
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'device_count?': type('number.integer'),
        'group?': type('number.integer | null'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'site?': type('number.integer | null'),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        type: type('number.integer'),
        'virtualmachine_count?': type('number.integer'),
      }),
    )
    .output(ClusterSchema),
  getVirtualizationInterfaces: oc
    .route({
      method: 'GET',
      path: '/virtualization/interfaces/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'enabled?': type('string'),
        'mtu?': type('string'),
        'q?': type('string'),
        'virtual_machine_id?': type('string'),
        'virtual_machine?': type('string'),
        'mac_address?': type('string'),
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
        'mtu__n?': type('string'),
        'mtu__lte?': type('string'),
        'mtu__lt?': type('string'),
        'mtu__gte?': type('string'),
        'mtu__gt?': type('string'),
        'virtual_machine_id__n?': type('string'),
        'virtual_machine__n?': type('string'),
        'mac_address__n?': type('string'),
        'mac_address__ic?': type('string'),
        'mac_address__nic?': type('string'),
        'mac_address__iew?': type('string'),
        'mac_address__niew?': type('string'),
        'mac_address__isw?': type('string'),
        'mac_address__nisw?': type('string'),
        'mac_address__ie?': type('string'),
        'mac_address__nie?': type('string'),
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
        results: type(VirtualMachineInterfaceSchema).array(),
      }),
    ),
  postVirtualizationInterfaces: oc
    .route({
      method: 'POST',
      path: '/virtualization/interfaces/',
      tags: ['virtualization'],
      successStatus: 201,
    })
    .input(WritableVirtualMachineInterfaceSchema)
    .output(VirtualMachineInterfaceSchema),
  getVirtualizationInterfacesId: oc
    .route({
      method: 'GET',
      path: '/virtualization/interfaces/{id}/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(VirtualMachineInterfaceSchema),
  putVirtualizationInterfacesId: oc
    .route({ method: 'PUT', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'enabled?': type('boolean'),
        'mac_address?': type('string | null'),
        'mode?': type("'access' | 'tagged' | 'tagged-all'"),
        'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'tagged_vlans?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        type: type.enumerated(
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
        ),
        'untagged_vlan?': type('number.integer | null'),
        'virtual_machine?': type('number.integer | null'),
      }),
    )
    .output(VirtualMachineInterfaceSchema),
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
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'enabled?': type('boolean'),
        'mac_address?': type('string | null'),
        'mode?': type("'access' | 'tagged' | 'tagged-all'"),
        'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'tagged_vlans?': type('number.integer[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        type: type.enumerated(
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
        ),
        'untagged_vlan?': type('number.integer | null'),
        'virtual_machine?': type('number.integer | null'),
      }),
    )
    .output(VirtualMachineInterfaceSchema),
  getVirtualizationVirtualMachines: oc
    .route({
      method: 'GET',
      path: '/virtualization/virtual-machines/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'cluster?': type('string'),
        'vcpus?': type('string'),
        'memory?': type('string'),
        'disk?': type('string'),
        'local_context_data?': type('string'),
        'tenant_group_id?': type('string'),
        'tenant_group?': type('string'),
        'tenant_id?': type('string'),
        'tenant?': type('string'),
        'created?': type('string'),
        'created__gte?': type('string'),
        'created__lte?': type('string'),
        'last_updated?': type('string'),
        'last_updated__gte?': type('string'),
        'last_updated__lte?': type('string'),
        'q?': type('string'),
        'status?': type('string'),
        'cluster_group_id?': type('string'),
        'cluster_group?': type('string'),
        'cluster_type_id?': type('string'),
        'cluster_type?': type('string'),
        'cluster_id?': type('string'),
        'region_id?': type('string'),
        'region?': type('string'),
        'site_id?': type('string'),
        'site?': type('string'),
        'role_id?': type('string'),
        'role?': type('string'),
        'platform_id?': type('string'),
        'platform?': type('string'),
        'mac_address?': type('string'),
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
        'tenant_group_id__n?': type('string'),
        'tenant_group__n?': type('string'),
        'tenant_id__n?': type('string'),
        'tenant__n?': type('string'),
        'status__n?': type('string'),
        'cluster_group_id__n?': type('string'),
        'cluster_group__n?': type('string'),
        'cluster_type_id__n?': type('string'),
        'cluster_type__n?': type('string'),
        'cluster_id__n?': type('string'),
        'region_id__n?': type('string'),
        'region__n?': type('string'),
        'site_id__n?': type('string'),
        'site__n?': type('string'),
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
        'tag__n?': type('string'),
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
  getVirtualizationVirtualMachinesId: oc
    .route({
      method: 'GET',
      path: '/virtualization/virtual-machines/{id}/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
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
        cluster: type('number.integer'),
        'comments?': type('string'),
        'config_context?': type({ '[string]': 'string' }),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'disk?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'local_context_data?': type('string | null'),
        'memory?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'platform?': type('number.integer | null'),
        'primary_ip?': type('string'),
        'primary_ip4?': type('number.integer | null'),
        'primary_ip6?': type('number.integer | null'),
        'role?': type('number.integer | null'),
        'site?': type('string'),
        'status?': type(
          "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'",
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        'vcpus?': type('number.integer >= 0 & number.integer <= 32767 | null'),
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
        cluster: type('number.integer'),
        'comments?': type('string'),
        'config_context?': type({ '[string]': 'string' }),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'custom_fields?': type({}),
        'disk?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'local_context_data?': type('string | null'),
        'memory?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'platform?': type('number.integer | null'),
        'primary_ip?': type('string'),
        'primary_ip4?': type('number.integer | null'),
        'primary_ip6?': type('number.integer | null'),
        'role?': type('number.integer | null'),
        'site?': type('string'),
        'status?': type(
          "'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'",
        ),
        'tags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
        'tenant?': type('number.integer | null'),
        'vcpus?': type('number.integer >= 0 & number.integer <= 32767 | null'),
      }),
    )
    .output(VirtualMachineWithConfigContextSchema),
}
