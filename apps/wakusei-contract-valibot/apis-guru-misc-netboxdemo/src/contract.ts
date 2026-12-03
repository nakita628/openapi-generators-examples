import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        term_side: v.optional(v.string()),
        port_speed: v.optional(v.string()),
        upstream_speed: v.optional(v.string()),
        xconnect_id: v.optional(v.string()),
        q: v.optional(v.string()),
        circuit_id: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        term_side__n: v.optional(v.string()),
        port_speed__n: v.optional(v.string()),
        port_speed__lte: v.optional(v.string()),
        port_speed__lt: v.optional(v.string()),
        port_speed__gte: v.optional(v.string()),
        port_speed__gt: v.optional(v.string()),
        upstream_speed__n: v.optional(v.string()),
        upstream_speed__lte: v.optional(v.string()),
        upstream_speed__lt: v.optional(v.string()),
        upstream_speed__gte: v.optional(v.string()),
        upstream_speed__gt: v.optional(v.string()),
        xconnect_id__n: v.optional(v.string()),
        xconnect_id__ic: v.optional(v.string()),
        xconnect_id__nic: v.optional(v.string()),
        xconnect_id__iew: v.optional(v.string()),
        xconnect_id__niew: v.optional(v.string()),
        xconnect_id__isw: v.optional(v.string()),
        xconnect_id__nisw: v.optional(v.string()),
        xconnect_id__ie: v.optional(v.string()),
        xconnect_id__nie: v.optional(v.string()),
        circuit_id__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(CircuitTerminationSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CircuitTerminationSchema),
  putCircuitsCircuitTerminationsId: oc
    .route({ method: 'PUT', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        circuit: v.pipe(v.number(), v.integer()),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        port_speed: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        pp_info: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        site: v.pipe(v.number(), v.integer()),
        term_side: v.picklist(['A', 'Z']),
        upstream_speed: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
            v.description('Upstream speed, if different from port speed'),
          ),
        ),
        xconnect_id: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchCircuitsCircuitTerminationsId: oc
    .route({ method: 'PATCH', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        circuit: v.pipe(v.number(), v.integer()),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        port_speed: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        pp_info: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        site: v.pipe(v.number(), v.integer()),
        term_side: v.picklist(['A', 'Z']),
        upstream_speed: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
            v.description('Upstream speed, if different from port speed'),
          ),
        ),
        xconnect_id: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        q: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(CircuitTypeSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CircuitTypeSchema),
  putCircuitsCircuitTypesId: oc
    .route({ method: 'PUT', path: '/circuits/circuit-types/{id}/', tags: ['circuits'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        circuit_count: v.optional(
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
    .output(CircuitTypeSchema),
  deleteCircuitsCircuitTypesId: oc
    .route({
      method: 'DELETE',
      path: '/circuits/circuit-types/{id}/',
      tags: ['circuits'],
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchCircuitsCircuitTypesId: oc
    .route({ method: 'PATCH', path: '/circuits/circuit-types/{id}/', tags: ['circuits'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        circuit_count: v.optional(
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
    .output(CircuitTypeSchema),
  getCircuitsCircuits: oc
    .route({
      method: 'GET',
      path: '/circuits/circuits/',
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        cid: v.optional(v.string()),
        install_date: v.optional(v.string()),
        commit_rate: v.optional(v.string()),
        tenant_group_id: v.optional(v.string()),
        tenant_group: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        provider_id: v.optional(v.string()),
        provider: v.optional(v.string()),
        type_id: v.optional(v.string()),
        type: v.optional(v.string()),
        status: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        cid__n: v.optional(v.string()),
        cid__ic: v.optional(v.string()),
        cid__nic: v.optional(v.string()),
        cid__iew: v.optional(v.string()),
        cid__niew: v.optional(v.string()),
        cid__isw: v.optional(v.string()),
        cid__nisw: v.optional(v.string()),
        cid__ie: v.optional(v.string()),
        cid__nie: v.optional(v.string()),
        install_date__n: v.optional(v.string()),
        install_date__lte: v.optional(v.string()),
        install_date__lt: v.optional(v.string()),
        install_date__gte: v.optional(v.string()),
        install_date__gt: v.optional(v.string()),
        commit_rate__n: v.optional(v.string()),
        commit_rate__lte: v.optional(v.string()),
        commit_rate__lt: v.optional(v.string()),
        commit_rate__gte: v.optional(v.string()),
        commit_rate__gt: v.optional(v.string()),
        tenant_group_id__n: v.optional(v.string()),
        tenant_group__n: v.optional(v.string()),
        tenant_id__n: v.optional(v.string()),
        tenant__n: v.optional(v.string()),
        provider_id__n: v.optional(v.string()),
        provider__n: v.optional(v.string()),
        type_id__n: v.optional(v.string()),
        type__n: v.optional(v.string()),
        status__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(CircuitSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CircuitSchema),
  putCircuitsCircuitsId: oc
    .route({ method: 'PUT', path: '/circuits/circuits/{id}/', tags: ['circuits'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        comments: v.optional(v.string()),
        commit_rate: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        install_date: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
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
        provider: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.picklist([
            'planned',
            'provisioning',
            'active',
            'offline',
            'deprovisioning',
            'decommissioned',
          ]),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        termination_a: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        termination_z: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        type: v.pipe(v.number(), v.integer()),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchCircuitsCircuitsId: oc
    .route({ method: 'PATCH', path: '/circuits/circuits/{id}/', tags: ['circuits'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        comments: v.optional(v.string()),
        commit_rate: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        install_date: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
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
        provider: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.picklist([
            'planned',
            'provisioning',
            'active',
            'offline',
            'deprovisioning',
            'decommissioned',
          ]),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        termination_a: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        termination_z: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        type: v.pipe(v.number(), v.integer()),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        asn: v.optional(v.string()),
        account: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        asn__n: v.optional(v.string()),
        asn__lte: v.optional(v.string()),
        asn__lt: v.optional(v.string()),
        asn__gte: v.optional(v.string()),
        asn__gt: v.optional(v.string()),
        account__n: v.optional(v.string()),
        account__ic: v.optional(v.string()),
        account__nic: v.optional(v.string()),
        account__iew: v.optional(v.string()),
        account__niew: v.optional(v.string()),
        account__isw: v.optional(v.string()),
        account__nisw: v.optional(v.string()),
        account__ie: v.optional(v.string()),
        account__nie: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ProviderSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ProviderSchema),
  putCircuitsProvidersId: oc
    .route({ method: 'PUT', path: '/circuits/providers/{id}/', tags: ['circuits'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        account: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        admin_contact: v.optional(v.string()),
        asn: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
            v.description('32-bit autonomous system number'),
          ),
        ),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
        noc_contact: v.optional(v.string()),
        portal_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchCircuitsProvidersId: oc
    .route({ method: 'PATCH', path: '/circuits/providers/{id}/', tags: ['circuits'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        account: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        admin_contact: v.optional(v.string()),
        asn: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
            v.description('32-bit autonomous system number'),
          ),
        ),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
        noc_contact: v.optional(v.string()),
        portal_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.optional(v.string()),
        label: v.optional(v.string()),
        length: v.optional(v.string()),
        length_unit: v.optional(v.string()),
        q: v.optional(v.string()),
        type: v.optional(v.string()),
        status: v.optional(v.string()),
        color: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        rack_id: v.optional(v.string()),
        rack: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        label__n: v.optional(v.string()),
        label__ic: v.optional(v.string()),
        label__nic: v.optional(v.string()),
        label__iew: v.optional(v.string()),
        label__niew: v.optional(v.string()),
        label__isw: v.optional(v.string()),
        label__nisw: v.optional(v.string()),
        label__ie: v.optional(v.string()),
        label__nie: v.optional(v.string()),
        length__n: v.optional(v.string()),
        length__lte: v.optional(v.string()),
        length__lt: v.optional(v.string()),
        length__gte: v.optional(v.string()),
        length__gt: v.optional(v.string()),
        length_unit__n: v.optional(v.string()),
        type__n: v.optional(v.string()),
        status__n: v.optional(v.string()),
        color__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(CableSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(CableSchema),
  putDcimCablesId: oc
    .route({ method: 'PUT', path: '/dcim/cables/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        label: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        length: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
        ),
        length_unit: v.optional(v.picklist(['m', 'cm', 'ft', 'in'])),
        status: v.optional(v.picklist(['connected', 'planned', 'decommissioning'])),
        termination_a: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
        termination_a_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        termination_a_type: v.string(),
        termination_b: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
        termination_b_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        termination_b_type: v.string(),
        type: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(CableSchema),
  deleteDcimCablesId: oc
    .route({ method: 'DELETE', path: '/dcim/cables/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimCablesId: oc
    .route({ method: 'PATCH', path: '/dcim/cables/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        color: v.optional(v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.maxCodePoints(6))),
        label: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        length: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
        ),
        length_unit: v.optional(v.picklist(['m', 'cm', 'ft', 'in'])),
        status: v.optional(v.picklist(['connected', 'planned', 'decommissioning'])),
        termination_a: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
        termination_a_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        termination_a_type: v.string(),
        termination_b: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
        termination_b_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        termination_b_type: v.string(),
        type: v.optional(
          v.picklist([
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
          ]),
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
    .input(v.object({ peer_device: v.string(), peer_interface: v.string() }))
    .output(DeviceSchema),
  getDcimConsoleConnections: oc
    .route({ method: 'GET', path: '/dcim/console-connections/', tags: ['dcim'] })
    .input(
      v.object({
        name: v.optional(v.string()),
        connection_status: v.optional(v.string()),
        site: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        connection_status__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ConsolePortSchema),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        q: v.optional(v.string()),
        devicetype_id: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        type__n: v.optional(v.string()),
        devicetype_id__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ConsolePortTemplateSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ConsolePortTemplateSchema),
  putDcimConsolePortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        type: v.optional(
          v.picklist([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ]),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimConsolePortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/console-port-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        type: v.optional(
          v.picklist([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ]),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        connection_status: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        tag: v.optional(v.string()),
        type: v.optional(v.string()),
        cabled: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        connection_status__n: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        device_id__n: v.optional(v.string()),
        device__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        type__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ConsolePortSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ConsolePortSchema),
  putDcimConsolePortsId: oc
    .route({ method: 'PUT', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
              'de-9',
              'db-25',
              'rj-11',
              'rj-12',
              'rj-45',
              'usb-a',
              'usb-b',
              'usb-c',
              'usb-mini-a',
              'usb-mini-b',
              'usb-micro-a',
              'usb-micro-b',
              'other',
            ]),
            v.description('Physical port type'),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimConsolePortsId: oc
    .route({ method: 'PATCH', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
              'de-9',
              'db-25',
              'rj-11',
              'rj-12',
              'rj-45',
              'usb-a',
              'usb-b',
              'usb-c',
              'usb-mini-a',
              'usb-mini-b',
              'usb-micro-a',
              'usb-micro-b',
              'other',
            ]),
            v.description('Physical port type'),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        q: v.optional(v.string()),
        devicetype_id: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        type__n: v.optional(v.string()),
        devicetype_id__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ConsoleServerPortTemplateSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ConsoleServerPortTemplateSchema),
  putDcimConsoleServerPortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        type: v.optional(
          v.picklist([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ]),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimConsoleServerPortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/console-server-port-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        type: v.optional(
          v.picklist([
            'de-9',
            'db-25',
            'rj-11',
            'rj-12',
            'rj-45',
            'usb-a',
            'usb-b',
            'usb-c',
            'usb-mini-a',
            'usb-mini-b',
            'usb-micro-a',
            'usb-micro-b',
            'other',
          ]),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        connection_status: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        tag: v.optional(v.string()),
        type: v.optional(v.string()),
        cabled: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        connection_status__n: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        device_id__n: v.optional(v.string()),
        device__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        type__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ConsoleServerPortSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ConsoleServerPortSchema),
  putDcimConsoleServerPortsId: oc
    .route({ method: 'PUT', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
              'de-9',
              'db-25',
              'rj-11',
              'rj-12',
              'rj-45',
              'usb-a',
              'usb-b',
              'usb-c',
              'usb-mini-a',
              'usb-mini-b',
              'usb-micro-a',
              'usb-micro-b',
              'other',
            ]),
            v.description('Physical port type'),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimConsoleServerPortsId: oc
    .route({ method: 'PATCH', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
              'de-9',
              'db-25',
              'rj-11',
              'rj-12',
              'rj-45',
              'usb-a',
              'usb-b',
              'usb-c',
              'usb-mini-a',
              'usb-mini-b',
              'usb-micro-a',
              'usb-micro-b',
              'other',
            ]),
            v.description('Physical port type'),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        q: v.optional(v.string()),
        devicetype_id: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        devicetype_id__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(DeviceBayTemplateSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeviceBayTemplateSchema),
  putDcimDeviceBayTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimDeviceBayTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/device-bay-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        device_id__n: v.optional(v.string()),
        device__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(DeviceBaySchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeviceBaySchema),
  putDcimDeviceBaysId: oc
    .route({ method: 'PUT', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        installed_device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimDeviceBaysId: oc
    .route({ method: 'PATCH', path: '/dcim/device-bays/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        installed_device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        color: v.optional(v.string()),
        vm_role: v.optional(v.string()),
        q: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        color__n: v.optional(v.string()),
        color__ic: v.optional(v.string()),
        color__nic: v.optional(v.string()),
        color__iew: v.optional(v.string()),
        color__niew: v.optional(v.string()),
        color__isw: v.optional(v.string()),
        color__nisw: v.optional(v.string()),
        color__ie: v.optional(v.string()),
        color__nie: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(DeviceRoleSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeviceRoleSchema),
  putDcimDeviceRolesId: oc
    .route({ method: 'PUT', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        vm_role: v.optional(
          v.pipe(v.boolean(), v.description('Virtual machines may be assigned to this role')),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimDeviceRolesId: oc
    .route({ method: 'PATCH', path: '/dcim/device-roles/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        vm_role: v.optional(
          v.pipe(v.boolean(), v.description('Virtual machines may be assigned to this role')),
        ),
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
      v.object({
        id: v.optional(v.string()),
        model: v.optional(v.string()),
        slug: v.optional(v.string()),
        part_number: v.optional(v.string()),
        u_height: v.optional(v.string()),
        is_full_depth: v.optional(v.string()),
        subdevice_role: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        manufacturer_id: v.optional(v.string()),
        manufacturer: v.optional(v.string()),
        console_ports: v.optional(v.string()),
        console_server_ports: v.optional(v.string()),
        power_ports: v.optional(v.string()),
        power_outlets: v.optional(v.string()),
        interfaces: v.optional(v.string()),
        pass_through_ports: v.optional(v.string()),
        device_bays: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        model__n: v.optional(v.string()),
        model__ic: v.optional(v.string()),
        model__nic: v.optional(v.string()),
        model__iew: v.optional(v.string()),
        model__niew: v.optional(v.string()),
        model__isw: v.optional(v.string()),
        model__nisw: v.optional(v.string()),
        model__ie: v.optional(v.string()),
        model__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        part_number__n: v.optional(v.string()),
        part_number__ic: v.optional(v.string()),
        part_number__nic: v.optional(v.string()),
        part_number__iew: v.optional(v.string()),
        part_number__niew: v.optional(v.string()),
        part_number__isw: v.optional(v.string()),
        part_number__nisw: v.optional(v.string()),
        part_number__ie: v.optional(v.string()),
        part_number__nie: v.optional(v.string()),
        u_height__n: v.optional(v.string()),
        u_height__lte: v.optional(v.string()),
        u_height__lt: v.optional(v.string()),
        u_height__gte: v.optional(v.string()),
        u_height__gt: v.optional(v.string()),
        subdevice_role__n: v.optional(v.string()),
        manufacturer_id__n: v.optional(v.string()),
        manufacturer__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(DeviceTypeSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeviceTypeSchema),
  putDcimDeviceTypesId: oc
    .route({ method: 'PUT', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        front_image: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        is_full_depth: v.optional(
          v.pipe(v.boolean(), v.description('Device consumes both front and rear rack faces')),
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
        manufacturer: v.pipe(v.number(), v.integer()),
        model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        part_number: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Discrete part number (optional)'),
          ),
        ),
        rear_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        subdevice_role: v.optional(
          v.pipe(
            v.picklist(['parent', 'child']),
            v.description(
              'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
            ),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        u_height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimDeviceTypesId: oc
    .route({ method: 'PATCH', path: '/dcim/device-types/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        front_image: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        is_full_depth: v.optional(
          v.pipe(v.boolean(), v.description('Device consumes both front and rear rack faces')),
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
        manufacturer: v.pipe(v.number(), v.integer()),
        model: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        part_number: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Discrete part number (optional)'),
          ),
        ),
        rear_image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        subdevice_role: v.optional(
          v.pipe(
            v.picklist(['parent', 'child']),
            v.description(
              'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
            ),
          ),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        u_height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        asset_tag: v.optional(v.string()),
        face: v.optional(v.string()),
        position: v.optional(v.string()),
        vc_position: v.optional(v.string()),
        vc_priority: v.optional(v.string()),
        tenant_group_id: v.optional(v.string()),
        tenant_group: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        local_context_data: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        manufacturer_id: v.optional(v.string()),
        manufacturer: v.optional(v.string()),
        device_type_id: v.optional(v.string()),
        role_id: v.optional(v.string()),
        role: v.optional(v.string()),
        platform_id: v.optional(v.string()),
        platform: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        rack_group_id: v.optional(v.string()),
        rack_id: v.optional(v.string()),
        cluster_id: v.optional(v.string()),
        model: v.optional(v.string()),
        status: v.optional(v.string()),
        is_full_depth: v.optional(v.string()),
        mac_address: v.optional(v.string()),
        serial: v.optional(v.string()),
        has_primary_ip: v.optional(v.string()),
        virtual_chassis_id: v.optional(v.string()),
        virtual_chassis_member: v.optional(v.string()),
        console_ports: v.optional(v.string()),
        console_server_ports: v.optional(v.string()),
        power_ports: v.optional(v.string()),
        power_outlets: v.optional(v.string()),
        interfaces: v.optional(v.string()),
        pass_through_ports: v.optional(v.string()),
        device_bays: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        asset_tag__n: v.optional(v.string()),
        asset_tag__ic: v.optional(v.string()),
        asset_tag__nic: v.optional(v.string()),
        asset_tag__iew: v.optional(v.string()),
        asset_tag__niew: v.optional(v.string()),
        asset_tag__isw: v.optional(v.string()),
        asset_tag__nisw: v.optional(v.string()),
        asset_tag__ie: v.optional(v.string()),
        asset_tag__nie: v.optional(v.string()),
        face__n: v.optional(v.string()),
        position__n: v.optional(v.string()),
        position__lte: v.optional(v.string()),
        position__lt: v.optional(v.string()),
        position__gte: v.optional(v.string()),
        position__gt: v.optional(v.string()),
        vc_position__n: v.optional(v.string()),
        vc_position__lte: v.optional(v.string()),
        vc_position__lt: v.optional(v.string()),
        vc_position__gte: v.optional(v.string()),
        vc_position__gt: v.optional(v.string()),
        vc_priority__n: v.optional(v.string()),
        vc_priority__lte: v.optional(v.string()),
        vc_priority__lt: v.optional(v.string()),
        vc_priority__gte: v.optional(v.string()),
        vc_priority__gt: v.optional(v.string()),
        tenant_group_id__n: v.optional(v.string()),
        tenant_group__n: v.optional(v.string()),
        tenant_id__n: v.optional(v.string()),
        tenant__n: v.optional(v.string()),
        manufacturer_id__n: v.optional(v.string()),
        manufacturer__n: v.optional(v.string()),
        device_type_id__n: v.optional(v.string()),
        role_id__n: v.optional(v.string()),
        role__n: v.optional(v.string()),
        platform_id__n: v.optional(v.string()),
        platform__n: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        rack_group_id__n: v.optional(v.string()),
        rack_id__n: v.optional(v.string()),
        cluster_id__n: v.optional(v.string()),
        model__n: v.optional(v.string()),
        status__n: v.optional(v.string()),
        mac_address__n: v.optional(v.string()),
        mac_address__ic: v.optional(v.string()),
        mac_address__nic: v.optional(v.string()),
        mac_address__iew: v.optional(v.string()),
        mac_address__niew: v.optional(v.string()),
        mac_address__isw: v.optional(v.string()),
        mac_address__nisw: v.optional(v.string()),
        mac_address__ie: v.optional(v.string()),
        mac_address__nie: v.optional(v.string()),
        virtual_chassis_id__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(DeviceWithConfigContextSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeviceWithConfigContextSchema),
  putDcimDevicesId: oc
    .route({ method: 'PUT', path: '/dcim/devices/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this device'),
          ),
        ),
        cluster: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        device_role: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        face: v.optional(v.picklist(['front', 'rear'])),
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
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
        parent_device: v.optional(NestedDeviceSchema),
        platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        position: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('The lowest-numbered unit occupied by the device'),
          ),
        ),
        primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        site: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.picklist([
            'offline',
            'active',
            'planned',
            'staged',
            'failed',
            'inventory',
            'decommissioning',
          ]),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vc_position: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
        ),
        vc_priority: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
        ),
        virtual_chassis: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(DeviceWithConfigContextSchema),
  deleteDcimDevicesId: oc
    .route({ method: 'DELETE', path: '/dcim/devices/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimDevicesId: oc
    .route({ method: 'PATCH', path: '/dcim/devices/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this device'),
          ),
        ),
        cluster: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        device_role: v.pipe(v.number(), v.integer()),
        device_type: v.pipe(v.number(), v.integer()),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        face: v.optional(v.picklist(['front', 'rear'])),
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
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(64)))),
        parent_device: v.optional(NestedDeviceSchema),
        platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        position: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('The lowest-numbered unit occupied by the device'),
          ),
        ),
        primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        site: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.picklist([
            'offline',
            'active',
            'planned',
            'staged',
            'failed',
            'inventory',
            'decommissioning',
          ]),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        vc_position: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
        ),
        vc_priority: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
        ),
        virtual_chassis: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        method: v.string(),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        q: v.optional(v.string()),
        devicetype_id: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        type__n: v.optional(v.string()),
        devicetype_id__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(FrontPortTemplateSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(FrontPortTemplateSchema),
  putDcimFrontPortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        rear_port: v.pipe(v.number(), v.integer()),
        rear_port_position: v.optional(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
        ),
        type: v.picklist([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimFrontPortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/front-port-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        rear_port: v.pipe(v.number(), v.integer()),
        rear_port_position: v.optional(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
        ),
        type: v.picklist([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        description: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        tag: v.optional(v.string()),
        cabled: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        type__n: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        device_id__n: v.optional(v.string()),
        device__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(FrontPortSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(FrontPortSchema),
  putDcimFrontPortsId: oc
    .route({ method: 'PUT', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        rear_port: v.pipe(v.number(), v.integer()),
        rear_port_position: v.optional(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.picklist([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimFrontPortsId: oc
    .route({ method: 'PATCH', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        rear_port: v.pipe(v.number(), v.integer()),
        rear_port_position: v.optional(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 1),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.picklist([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(FrontPortSchema),
  getDcimInterfaceConnections: oc
    .route({ method: 'GET', path: '/dcim/interface-connections/', tags: ['dcim'] })
    .input(
      v.object({
        connection_status: v.optional(v.string()),
        site: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        connection_status__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(InterfaceConnectionSchema),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        mgmt_only: v.optional(v.string()),
        q: v.optional(v.string()),
        devicetype_id: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        type__n: v.optional(v.string()),
        devicetype_id__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(InterfaceTemplateSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(InterfaceTemplateSchema),
  putDcimInterfaceTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        mgmt_only: v.optional(v.boolean()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimInterfaceTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/interface-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        mgmt_only: v.optional(v.boolean()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        connection_status: v.optional(v.string()),
        type: v.optional(v.string()),
        enabled: v.optional(v.string()),
        mtu: v.optional(v.string()),
        mgmt_only: v.optional(v.string()),
        mode: v.optional(v.string()),
        description: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        tag: v.optional(v.string()),
        cabled: v.optional(v.string()),
        kind: v.optional(v.string()),
        lag_id: v.optional(v.string()),
        mac_address: v.optional(v.string()),
        vlan_id: v.optional(v.string()),
        vlan: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        connection_status__n: v.optional(v.string()),
        type__n: v.optional(v.string()),
        mtu__n: v.optional(v.string()),
        mtu__lte: v.optional(v.string()),
        mtu__lt: v.optional(v.string()),
        mtu__gte: v.optional(v.string()),
        mtu__gt: v.optional(v.string()),
        mode__n: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        lag_id__n: v.optional(v.string()),
        mac_address__n: v.optional(v.string()),
        mac_address__ic: v.optional(v.string()),
        mac_address__nic: v.optional(v.string()),
        mac_address__iew: v.optional(v.string()),
        mac_address__niew: v.optional(v.string()),
        mac_address__isw: v.optional(v.string()),
        mac_address__nisw: v.optional(v.string()),
        mac_address__ie: v.optional(v.string()),
        mac_address__nie: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(DeviceInterfaceSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeviceInterfaceSchema),
  putDcimInterfacesId: oc
    .route({ method: 'PUT', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        count_ipaddresses: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        enabled: v.optional(v.boolean()),
        lag: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        mac_address: v.optional(v.nullable(v.string())),
        mgmt_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('This interface is used only for out-of-band management'),
          ),
        ),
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
      }),
    )
    .output(DeviceInterfaceSchema),
  deleteDcimInterfacesId: oc
    .route({ method: 'DELETE', path: '/dcim/interfaces/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimInterfacesId: oc
    .route({ method: 'PATCH', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        count_ipaddresses: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        enabled: v.optional(v.boolean()),
        lag: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        mac_address: v.optional(v.nullable(v.string())),
        mgmt_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('This interface is used only for out-of-band management'),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        part_id: v.optional(v.string()),
        asset_tag: v.optional(v.string()),
        discovered: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        tag: v.optional(v.string()),
        parent_id: v.optional(v.string()),
        manufacturer_id: v.optional(v.string()),
        manufacturer: v.optional(v.string()),
        serial: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        part_id__n: v.optional(v.string()),
        part_id__ic: v.optional(v.string()),
        part_id__nic: v.optional(v.string()),
        part_id__iew: v.optional(v.string()),
        part_id__niew: v.optional(v.string()),
        part_id__isw: v.optional(v.string()),
        part_id__nisw: v.optional(v.string()),
        part_id__ie: v.optional(v.string()),
        part_id__nie: v.optional(v.string()),
        asset_tag__n: v.optional(v.string()),
        asset_tag__ic: v.optional(v.string()),
        asset_tag__nic: v.optional(v.string()),
        asset_tag__iew: v.optional(v.string()),
        asset_tag__niew: v.optional(v.string()),
        asset_tag__isw: v.optional(v.string()),
        asset_tag__nisw: v.optional(v.string()),
        asset_tag__ie: v.optional(v.string()),
        asset_tag__nie: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        device_id__n: v.optional(v.string()),
        device__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        parent_id__n: v.optional(v.string()),
        manufacturer_id__n: v.optional(v.string()),
        manufacturer__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(InventoryItemSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(InventoryItemSchema),
  putDcimInventoryItemsId: oc
    .route({ method: 'PUT', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this item'),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        discovered: v.optional(
          v.pipe(v.boolean(), v.description('This item was automatically discovered')),
        ),
        manufacturer: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        part_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Manufacturer-assigned part identifier'),
          ),
        ),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimInventoryItemsId: oc
    .route({ method: 'PATCH', path: '/dcim/inventory-items/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this item'),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        discovered: v.optional(
          v.pipe(v.boolean(), v.description('This item was automatically discovered')),
        ),
        manufacturer: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        part_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Manufacturer-assigned part identifier'),
          ),
        ),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        description: v.optional(v.string()),
        q: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ManufacturerSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ManufacturerSchema),
  putDcimManufacturersId: oc
    .route({ method: 'PUT', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        devicetype_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        inventoryitem_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        platform_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimManufacturersId: oc
    .route({ method: 'PATCH', path: '/dcim/manufacturers/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        devicetype_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        inventoryitem_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        platform_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        napalm_driver: v.optional(v.string()),
        description: v.optional(v.string()),
        q: v.optional(v.string()),
        manufacturer_id: v.optional(v.string()),
        manufacturer: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        napalm_driver__n: v.optional(v.string()),
        napalm_driver__ic: v.optional(v.string()),
        napalm_driver__nic: v.optional(v.string()),
        napalm_driver__iew: v.optional(v.string()),
        napalm_driver__niew: v.optional(v.string()),
        napalm_driver__isw: v.optional(v.string()),
        napalm_driver__nisw: v.optional(v.string()),
        napalm_driver__ie: v.optional(v.string()),
        napalm_driver__nie: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        manufacturer_id__n: v.optional(v.string()),
        manufacturer__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PlatformSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PlatformSchema),
  putDcimPlatformsId: oc
    .route({ method: 'PUT', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        manufacturer: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Optionally limit this platform to devices of a certain manufacturer'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        napalm_args: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
            ),
          ),
        ),
        napalm_driver: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('The name of the NAPALM driver to use when interacting with devices'),
          ),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(PlatformSchema),
  deleteDcimPlatformsId: oc
    .route({ method: 'DELETE', path: '/dcim/platforms/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimPlatformsId: oc
    .route({ method: 'PATCH', path: '/dcim/platforms/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        manufacturer: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Optionally limit this platform to devices of a certain manufacturer'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        napalm_args: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Additional arguments to pass when initiating the NAPALM driver (JSON format)',
            ),
          ),
        ),
        napalm_driver: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('The name of the NAPALM driver to use when interacting with devices'),
          ),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(PlatformSchema),
  getDcimPowerConnections: oc
    .route({ method: 'GET', path: '/dcim/power-connections/', tags: ['dcim'] })
    .input(
      v.object({
        name: v.optional(v.string()),
        connection_status: v.optional(v.string()),
        site: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        connection_status__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerPortSchema),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        status: v.optional(v.string()),
        type: v.optional(v.string()),
        supply: v.optional(v.string()),
        phase: v.optional(v.string()),
        voltage: v.optional(v.string()),
        amperage: v.optional(v.string()),
        max_utilization: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        power_panel_id: v.optional(v.string()),
        rack_id: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        status__n: v.optional(v.string()),
        type__n: v.optional(v.string()),
        supply__n: v.optional(v.string()),
        phase__n: v.optional(v.string()),
        voltage__n: v.optional(v.string()),
        voltage__lte: v.optional(v.string()),
        voltage__lt: v.optional(v.string()),
        voltage__gte: v.optional(v.string()),
        voltage__gt: v.optional(v.string()),
        amperage__n: v.optional(v.string()),
        amperage__lte: v.optional(v.string()),
        amperage__lt: v.optional(v.string()),
        amperage__gte: v.optional(v.string()),
        amperage__gt: v.optional(v.string()),
        max_utilization__n: v.optional(v.string()),
        max_utilization__lte: v.optional(v.string()),
        max_utilization__lt: v.optional(v.string()),
        max_utilization__gte: v.optional(v.string()),
        max_utilization__gt: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        power_panel_id__n: v.optional(v.string()),
        rack_id__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerFeedSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PowerFeedSchema),
  putDcimPowerFeedsId: oc
    .route({ method: 'PUT', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amperage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
        max_utilization: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Maximum permissible draw (percentage)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        phase: v.optional(v.picklist(['single-phase', 'three-phase'])),
        power_panel: v.pipe(v.number(), v.integer()),
        rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.picklist(['offline', 'active', 'planned', 'failed'])),
        supply: v.optional(v.picklist(['ac', 'dc'])),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(v.picklist(['primary', 'redundant'])),
        voltage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-32768), v.maxValue(32767))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimPowerFeedsId: oc
    .route({ method: 'PATCH', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        amperage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
        max_utilization: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Maximum permissible draw (percentage)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        phase: v.optional(v.picklist(['single-phase', 'three-phase'])),
        power_panel: v.pipe(v.number(), v.integer()),
        rack: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        status: v.optional(v.picklist(['offline', 'active', 'planned', 'failed'])),
        supply: v.optional(v.picklist(['ac', 'dc'])),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(v.picklist(['primary', 'redundant'])),
        voltage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-32768), v.maxValue(32767))),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        feed_leg: v.optional(v.string()),
        q: v.optional(v.string()),
        devicetype_id: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        type__n: v.optional(v.string()),
        feed_leg__n: v.optional(v.string()),
        devicetype_id__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerOutletTemplateSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PowerOutletTemplateSchema),
  putDcimPowerOutletTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        feed_leg: v.optional(
          v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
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
          ]),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimPowerOutletTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/power-outlet-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        feed_leg: v.optional(
          v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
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
          ]),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        feed_leg: v.optional(v.string()),
        description: v.optional(v.string()),
        connection_status: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        tag: v.optional(v.string()),
        type: v.optional(v.string()),
        cabled: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        feed_leg__n: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        connection_status__n: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        device_id__n: v.optional(v.string()),
        device__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        type__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerOutletSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PowerOutletSchema),
  putDcimPowerOutletsId: oc
    .route({ method: 'PUT', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        feed_leg: v.optional(
          v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Physical port type'),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimPowerOutletsId: oc
    .route({ method: 'PATCH', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        feed_leg: v.optional(
          v.pipe(v.picklist(['A', 'B', 'C']), v.description('Phase (for three-phase feeds)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        power_port: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Physical port type'),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        rack_group_id: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        rack_group_id__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerPanelSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PowerPanelSchema),
  putDcimPowerPanelsId: oc
    .route({ method: 'PUT', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        powerfeed_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        rack_group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site: v.pipe(v.number(), v.integer()),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimPowerPanelsId: oc
    .route({ method: 'PATCH', path: '/dcim/power-panels/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        powerfeed_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        rack_group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site: v.pipe(v.number(), v.integer()),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        maximum_draw: v.optional(v.string()),
        allocated_draw: v.optional(v.string()),
        q: v.optional(v.string()),
        devicetype_id: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        type__n: v.optional(v.string()),
        maximum_draw__n: v.optional(v.string()),
        maximum_draw__lte: v.optional(v.string()),
        maximum_draw__lt: v.optional(v.string()),
        maximum_draw__gte: v.optional(v.string()),
        maximum_draw__gt: v.optional(v.string()),
        allocated_draw__n: v.optional(v.string()),
        allocated_draw__lte: v.optional(v.string()),
        allocated_draw__lt: v.optional(v.string()),
        allocated_draw__gte: v.optional(v.string()),
        allocated_draw__gt: v.optional(v.string()),
        devicetype_id__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerPortTemplateSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PowerPortTemplateSchema),
  putDcimPowerPortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        allocated_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Allocated power draw (watts)'),
          ),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        maximum_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Maximum power draw (watts)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        type: v.optional(
          v.picklist([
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
          ]),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimPowerPortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/power-port-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        allocated_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Allocated power draw (watts)'),
          ),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        maximum_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Maximum power draw (watts)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        type: v.optional(
          v.picklist([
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
          ]),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        maximum_draw: v.optional(v.string()),
        allocated_draw: v.optional(v.string()),
        description: v.optional(v.string()),
        connection_status: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        tag: v.optional(v.string()),
        type: v.optional(v.string()),
        cabled: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        maximum_draw__n: v.optional(v.string()),
        maximum_draw__lte: v.optional(v.string()),
        maximum_draw__lt: v.optional(v.string()),
        maximum_draw__gte: v.optional(v.string()),
        maximum_draw__gt: v.optional(v.string()),
        allocated_draw__n: v.optional(v.string()),
        allocated_draw__lte: v.optional(v.string()),
        allocated_draw__lt: v.optional(v.string()),
        allocated_draw__gte: v.optional(v.string()),
        allocated_draw__gt: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        connection_status__n: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        device_id__n: v.optional(v.string()),
        device__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        type__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PowerPortSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PowerPortSchema),
  putDcimPowerPortsId: oc
    .route({ method: 'PUT', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        allocated_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Allocated power draw (watts)'),
          ),
        ),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        maximum_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Maximum power draw (watts)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Physical port type'),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimPowerPortsId: oc
    .route({ method: 'PATCH', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        allocated_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Allocated power draw (watts)'),
          ),
        ),
        cable: v.optional(NestedCableSchema),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        maximum_draw: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32767))),
            v.description('Maximum power draw (watts)'),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Physical port type'),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        description: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        parent_id: v.optional(v.string()),
        parent: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        parent_id__n: v.optional(v.string()),
        parent__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RackGroupSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RackGroupSchema),
  putDcimRackGroupsId: oc
    .route({ method: 'PUT', path: '/dcim/rack-groups/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        site: v.pipe(v.number(), v.integer()),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimRackGroupsId: oc
    .route({ method: 'PATCH', path: '/dcim/rack-groups/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        site: v.pipe(v.number(), v.integer()),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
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
      v.object({
        id: v.optional(v.string()),
        created: v.optional(v.string()),
        tenant_group_id: v.optional(v.string()),
        tenant_group: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        q: v.optional(v.string()),
        rack_id: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        group_id: v.optional(v.string()),
        group: v.optional(v.string()),
        user_id: v.optional(v.string()),
        user: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        created__n: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        created__lt: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__gt: v.optional(v.string()),
        tenant_group_id__n: v.optional(v.string()),
        tenant_group__n: v.optional(v.string()),
        tenant_id__n: v.optional(v.string()),
        tenant__n: v.optional(v.string()),
        rack_id__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        group_id__n: v.optional(v.string()),
        group__n: v.optional(v.string()),
        user_id__n: v.optional(v.string()),
        user__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RackReservationSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RackReservationSchema),
  putDcimRackReservationsId: oc
    .route({ method: 'PUT', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        description: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        rack: v.pipe(v.number(), v.integer()),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        units: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
        user: v.pipe(v.number(), v.integer()),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimRackReservationsId: oc
    .route({ method: 'PATCH', path: '/dcim/rack-reservations/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        description: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        rack: v.pipe(v.number(), v.integer()),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        units: v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
        user: v.pipe(v.number(), v.integer()),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        color: v.optional(v.string()),
        q: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        color__n: v.optional(v.string()),
        color__ic: v.optional(v.string()),
        color__nic: v.optional(v.string()),
        color__iew: v.optional(v.string()),
        color__niew: v.optional(v.string()),
        color__isw: v.optional(v.string()),
        color__nisw: v.optional(v.string()),
        color__ie: v.optional(v.string()),
        color__nie: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RackRoleSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RackRoleSchema),
  putDcimRackRolesId: oc
    .route({ method: 'PUT', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(RackRoleSchema),
  deleteDcimRackRolesId: oc
    .route({ method: 'DELETE', path: '/dcim/rack-roles/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimRackRolesId: oc
    .route({ method: 'PATCH', path: '/dcim/rack-roles/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        facility_id: v.optional(v.string()),
        asset_tag: v.optional(v.string()),
        type: v.optional(v.string()),
        width: v.optional(v.string()),
        u_height: v.optional(v.string()),
        desc_units: v.optional(v.string()),
        outer_width: v.optional(v.string()),
        outer_depth: v.optional(v.string()),
        outer_unit: v.optional(v.string()),
        tenant_group_id: v.optional(v.string()),
        tenant_group: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        group_id: v.optional(v.string()),
        group: v.optional(v.string()),
        status: v.optional(v.string()),
        role_id: v.optional(v.string()),
        role: v.optional(v.string()),
        serial: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        facility_id__n: v.optional(v.string()),
        facility_id__ic: v.optional(v.string()),
        facility_id__nic: v.optional(v.string()),
        facility_id__iew: v.optional(v.string()),
        facility_id__niew: v.optional(v.string()),
        facility_id__isw: v.optional(v.string()),
        facility_id__nisw: v.optional(v.string()),
        facility_id__ie: v.optional(v.string()),
        facility_id__nie: v.optional(v.string()),
        asset_tag__n: v.optional(v.string()),
        asset_tag__ic: v.optional(v.string()),
        asset_tag__nic: v.optional(v.string()),
        asset_tag__iew: v.optional(v.string()),
        asset_tag__niew: v.optional(v.string()),
        asset_tag__isw: v.optional(v.string()),
        asset_tag__nisw: v.optional(v.string()),
        asset_tag__ie: v.optional(v.string()),
        asset_tag__nie: v.optional(v.string()),
        type__n: v.optional(v.string()),
        width__n: v.optional(v.string()),
        u_height__n: v.optional(v.string()),
        u_height__lte: v.optional(v.string()),
        u_height__lt: v.optional(v.string()),
        u_height__gte: v.optional(v.string()),
        u_height__gt: v.optional(v.string()),
        outer_width__n: v.optional(v.string()),
        outer_width__lte: v.optional(v.string()),
        outer_width__lt: v.optional(v.string()),
        outer_width__gte: v.optional(v.string()),
        outer_width__gt: v.optional(v.string()),
        outer_depth__n: v.optional(v.string()),
        outer_depth__lte: v.optional(v.string()),
        outer_depth__lt: v.optional(v.string()),
        outer_depth__gte: v.optional(v.string()),
        outer_depth__gt: v.optional(v.string()),
        outer_unit__n: v.optional(v.string()),
        tenant_group_id__n: v.optional(v.string()),
        tenant_group__n: v.optional(v.string()),
        tenant_id__n: v.optional(v.string()),
        tenant__n: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        group_id__n: v.optional(v.string()),
        group__n: v.optional(v.string()),
        status__n: v.optional(v.string()),
        role_id__n: v.optional(v.string()),
        role__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RackSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RackSchema),
  putDcimRacksId: oc
    .route({ method: 'PUT', path: '/dcim/racks/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this rack'),
          ),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        desc_units: v.optional(
          v.pipe(v.boolean(), v.description('Units are numbered top-to-bottom')),
        ),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        facility_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('Locally-assigned identifier'),
          ),
        ),
        group: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Assigned group')),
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
        outer_depth: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
            v.description('Outer dimension of rack (depth)'),
          ),
        ),
        outer_unit: v.optional(v.picklist(['mm', 'in'])),
        outer_width: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
            v.description('Outer dimension of rack (width)'),
          ),
        ),
        powerfeed_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        role: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Functional role')),
        ),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        site: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.picklist(['reserved', 'available', 'planned', 'active', 'deprecated']),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
            '2-post-frame',
            '4-post-frame',
            '4-post-cabinet',
            'wall-frame',
            'wall-cabinet',
          ]),
        ),
        u_height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Height in rack units'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.union([v.literal(10), v.literal(19), v.literal(21), v.literal(23)]),
            v.description('Rail-to-rail width'),
          ),
        ),
      }),
    )
    .output(RackSchema),
  deleteDcimRacksId: oc
    .route({ method: 'DELETE', path: '/dcim/racks/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimRacksId: oc
    .route({ method: 'PATCH', path: '/dcim/racks/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        asset_tag: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('A unique tag used to identify this rack'),
          ),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        desc_units: v.optional(
          v.pipe(v.boolean(), v.description('Units are numbered top-to-bottom')),
        ),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        facility_id: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('Locally-assigned identifier'),
          ),
        ),
        group: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Assigned group')),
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
        outer_depth: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
            v.description('Outer dimension of rack (depth)'),
          ),
        ),
        outer_unit: v.optional(v.picklist(['mm', 'in'])),
        outer_width: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
            v.description('Outer dimension of rack (width)'),
          ),
        ),
        powerfeed_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        role: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Functional role')),
        ),
        serial: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        site: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.picklist(['reserved', 'available', 'planned', 'active', 'deprecated']),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        type: v.optional(
          v.picklist([
            '2-post-frame',
            '4-post-frame',
            '4-post-cabinet',
            'wall-frame',
            'wall-cabinet',
          ]),
        ),
        u_height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Height in rack units'),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.union([v.literal(10), v.literal(19), v.literal(21), v.literal(23)]),
            v.description('Rail-to-rail width'),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        q: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        face: v.optional(v.optional(v.picklist(['front', 'rear']), 'front')),
        render: v.optional(v.optional(v.picklist(['json', 'svg']), 'json')),
        unit_width: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '220',
            ),
            v.metadata({ default: 220 }),
          ),
        ),
        unit_height: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '22',
            ),
            v.metadata({ default: 22 }),
          ),
        ),
        legend_width: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        exclude: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        expand_devices: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        include_images: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.array(RackUnitSchema)),
  getDcimRearPortTemplates: oc
    .route({
      method: 'GET',
      path: '/dcim/rear-port-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        positions: v.optional(v.string()),
        q: v.optional(v.string()),
        devicetype_id: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        type__n: v.optional(v.string()),
        positions__n: v.optional(v.string()),
        positions__lte: v.optional(v.string()),
        positions__lt: v.optional(v.string()),
        positions__gte: v.optional(v.string()),
        positions__gt: v.optional(v.string()),
        devicetype_id__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RearPortTemplateSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RearPortTemplateSchema),
  putDcimRearPortTemplatesId: oc
    .route({ method: 'PUT', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
        type: v.picklist([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimRearPortTemplatesId: oc
    .route({ method: 'PATCH', path: '/dcim/rear-port-templates/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        device_type: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
        type: v.picklist([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        positions: v.optional(v.string()),
        description: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        tag: v.optional(v.string()),
        cabled: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        type__n: v.optional(v.string()),
        positions__n: v.optional(v.string()),
        positions__lte: v.optional(v.string()),
        positions__lt: v.optional(v.string()),
        positions__gte: v.optional(v.string()),
        positions__gt: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        device_id__n: v.optional(v.string()),
        device__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RearPortSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RearPortSchema),
  putDcimRearPortsId: oc
    .route({ method: 'PUT', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.picklist([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
      }),
    )
    .output(RearPortSchema),
  deleteDcimRearPortsId: oc
    .route({ method: 'DELETE', path: '/dcim/rear-ports/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimRearPortsId: oc
    .route({ method: 'PATCH', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cable: v.optional(NestedCableSchema),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        positions: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64))),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        type: v.picklist([
          '8p8c',
          '110-punch',
          'bnc',
          'mrj21',
          'fc',
          'lc',
          'lc-apc',
          'lsh',
          'lsh-apc',
          'mpo',
          'mtrj',
          'sc',
          'sc-apc',
          'st',
        ]),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        description: v.optional(v.string()),
        q: v.optional(v.string()),
        parent_id: v.optional(v.string()),
        parent: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        parent_id__n: v.optional(v.string()),
        parent__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RegionSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RegionSchema),
  putDcimRegionsId: oc
    .route({ method: 'PUT', path: '/dcim/regions/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(RegionSchema),
  deleteDcimRegionsId: oc
    .route({ method: 'DELETE', path: '/dcim/regions/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimRegionsId: oc
    .route({ method: 'PATCH', path: '/dcim/regions/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        site_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        facility: v.optional(v.string()),
        asn: v.optional(v.string()),
        latitude: v.optional(v.string()),
        longitude: v.optional(v.string()),
        contact_name: v.optional(v.string()),
        contact_phone: v.optional(v.string()),
        contact_email: v.optional(v.string()),
        tenant_group_id: v.optional(v.string()),
        tenant_group: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        status: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        facility__n: v.optional(v.string()),
        facility__ic: v.optional(v.string()),
        facility__nic: v.optional(v.string()),
        facility__iew: v.optional(v.string()),
        facility__niew: v.optional(v.string()),
        facility__isw: v.optional(v.string()),
        facility__nisw: v.optional(v.string()),
        facility__ie: v.optional(v.string()),
        facility__nie: v.optional(v.string()),
        asn__n: v.optional(v.string()),
        asn__lte: v.optional(v.string()),
        asn__lt: v.optional(v.string()),
        asn__gte: v.optional(v.string()),
        asn__gt: v.optional(v.string()),
        latitude__n: v.optional(v.string()),
        latitude__lte: v.optional(v.string()),
        latitude__lt: v.optional(v.string()),
        latitude__gte: v.optional(v.string()),
        latitude__gt: v.optional(v.string()),
        longitude__n: v.optional(v.string()),
        longitude__lte: v.optional(v.string()),
        longitude__lt: v.optional(v.string()),
        longitude__gte: v.optional(v.string()),
        longitude__gt: v.optional(v.string()),
        contact_name__n: v.optional(v.string()),
        contact_name__ic: v.optional(v.string()),
        contact_name__nic: v.optional(v.string()),
        contact_name__iew: v.optional(v.string()),
        contact_name__niew: v.optional(v.string()),
        contact_name__isw: v.optional(v.string()),
        contact_name__nisw: v.optional(v.string()),
        contact_name__ie: v.optional(v.string()),
        contact_name__nie: v.optional(v.string()),
        contact_phone__n: v.optional(v.string()),
        contact_phone__ic: v.optional(v.string()),
        contact_phone__nic: v.optional(v.string()),
        contact_phone__iew: v.optional(v.string()),
        contact_phone__niew: v.optional(v.string()),
        contact_phone__isw: v.optional(v.string()),
        contact_phone__nisw: v.optional(v.string()),
        contact_phone__ie: v.optional(v.string()),
        contact_phone__nie: v.optional(v.string()),
        contact_email__n: v.optional(v.string()),
        contact_email__ic: v.optional(v.string()),
        contact_email__nic: v.optional(v.string()),
        contact_email__iew: v.optional(v.string()),
        contact_email__niew: v.optional(v.string()),
        contact_email__isw: v.optional(v.string()),
        contact_email__nisw: v.optional(v.string()),
        contact_email__ie: v.optional(v.string()),
        contact_email__nie: v.optional(v.string()),
        tenant_group_id__n: v.optional(v.string()),
        tenant_group__n: v.optional(v.string()),
        tenant_id__n: v.optional(v.string()),
        tenant__n: v.optional(v.string()),
        status__n: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(SiteSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(SiteSchema),
  putDcimSitesId: oc
    .route({ method: 'PUT', path: '/dcim/sites/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        asn: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
            v.description('32-bit autonomous system number'),
          ),
        ),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        comments: v.optional(v.string()),
        contact_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        contact_name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        contact_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        facility: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Local facility ID or description'),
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
        latitude: v.optional(
          v.pipe(v.nullable(v.string()), v.description('GPS coordinate (latitude)')),
        ),
        longitude: v.optional(
          v.pipe(v.nullable(v.string()), v.description('GPS coordinate (longitude)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        physical_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        prefix_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        region: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        shipping_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        status: v.optional(v.picklist(['active', 'planned', 'retired'])),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        time_zone: v.optional(v.string()),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        vlan_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(SiteSchema),
  deleteDcimSitesId: oc
    .route({ method: 'DELETE', path: '/dcim/sites/{id}/', tags: ['dcim'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimSitesId: oc
    .route({ method: 'PATCH', path: '/dcim/sites/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        asn: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
            v.description('32-bit autonomous system number'),
          ),
        ),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        comments: v.optional(v.string()),
        contact_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        contact_name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        contact_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        facility: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description('Local facility ID or description'),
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
        latitude: v.optional(
          v.pipe(v.nullable(v.string()), v.description('GPS coordinate (latitude)')),
        ),
        longitude: v.optional(
          v.pipe(v.nullable(v.string()), v.description('GPS coordinate (longitude)')),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        physical_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        prefix_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        region: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        shipping_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        status: v.optional(v.picklist(['active', 'planned', 'retired'])),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        time_zone: v.optional(v.string()),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        vlan_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.optional(v.string()),
        domain: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        domain__n: v.optional(v.string()),
        domain__ic: v.optional(v.string()),
        domain__nic: v.optional(v.string()),
        domain__iew: v.optional(v.string()),
        domain__niew: v.optional(v.string()),
        domain__isw: v.optional(v.string()),
        domain__nisw: v.optional(v.string()),
        domain__ie: v.optional(v.string()),
        domain__nie: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        tenant_id__n: v.optional(v.string()),
        tenant__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(VirtualChassisSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(VirtualChassisSchema),
  putDcimVirtualChassisId: oc
    .route({ method: 'PUT', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        master: v.pipe(v.number(), v.integer()),
        member_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchDcimVirtualChassisId: oc
    .route({ method: 'PATCH', path: '/dcim/virtual-chassis/{id}/', tags: ['dcim'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        domain: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        master: v.pipe(v.number(), v.integer()),
        member_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
    .input(v.object({ id: v.string() })),
  getExtrasConfigContexts: oc
    .route({
      method: 'GET',
      path: '/extras/config-contexts/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        is_active: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        role_id: v.optional(v.string()),
        role: v.optional(v.string()),
        platform_id: v.optional(v.string()),
        platform: v.optional(v.string()),
        cluster_group_id: v.optional(v.string()),
        cluster_group: v.optional(v.string()),
        cluster_id: v.optional(v.string()),
        tenant_group_id: v.optional(v.string()),
        tenant_group: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        role_id__n: v.optional(v.string()),
        role__n: v.optional(v.string()),
        platform_id__n: v.optional(v.string()),
        platform__n: v.optional(v.string()),
        cluster_group_id__n: v.optional(v.string()),
        cluster_group__n: v.optional(v.string()),
        cluster_id__n: v.optional(v.string()),
        tenant_group_id__n: v.optional(v.string()),
        tenant_group__n: v.optional(v.string()),
        tenant_id__n: v.optional(v.string()),
        tenant__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ConfigContextSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ConfigContextSchema),
  putExtrasConfigContextsId: oc
    .route({ method: 'PUT', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cluster_groups: v.optional(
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
        data: v.string(),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        is_active: v.optional(v.boolean()),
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
        sites: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/))),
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
        weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchExtrasConfigContextsId: oc
    .route({ method: 'PATCH', path: '/extras/config-contexts/{id}/', tags: ['extras'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        cluster_groups: v.optional(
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
        data: v.string(),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        is_active: v.optional(v.boolean()),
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
        sites: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/))),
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
        weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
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
      v.object({
        id: v.optional(v.string()),
        content_type: v.optional(v.string()),
        name: v.optional(v.string()),
        template_language: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        content_type__n: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        template_language__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ExportTemplateSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ExportTemplateSchema),
  putExtrasExportTemplatesId: oc
    .route({ method: 'PUT', path: '/extras/export-templates/{id}/', tags: ['extras'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content_type: v.string(),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        file_extension: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(15)),
            v.description('Extension to append to the rendered filename'),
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
            'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          ),
        ),
        template_language: v.optional(v.picklist(['django', 'jinja2'])),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchExtrasExportTemplatesId: oc
    .route({ method: 'PATCH', path: '/extras/export-templates/{id}/', tags: ['extras'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content_type: v.string(),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        file_extension: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(15)),
            v.description('Extension to append to the rendered filename'),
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
            'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          ),
        ),
        template_language: v.optional(v.picklist(['django', 'jinja2'])),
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
      v.object({
        id: v.optional(v.string()),
        type: v.optional(v.string()),
        name: v.optional(v.string()),
        template_language: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        type__n: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        template_language__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(GraphSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(GraphSchema),
  putExtrasGraphsId: oc
    .route({ method: 'PUT', path: '/extras/graphs/{id}/', tags: ['extras'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        link: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        source: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        template_language: v.optional(v.picklist(['django', 'jinja2'])),
        type: v.string(),
        weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      }),
    )
    .output(GraphSchema),
  deleteExtrasGraphsId: oc
    .route({ method: 'DELETE', path: '/extras/graphs/{id}/', tags: ['extras'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchExtrasGraphsId: oc
    .route({ method: 'PATCH', path: '/extras/graphs/{id}/', tags: ['extras'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        link: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        source: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        template_language: v.optional(v.picklist(['django', 'jinja2'])),
        type: v.string(),
        weight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ImageAttachmentSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ImageAttachmentSchema),
  putExtrasImageAttachmentsId: oc
    .route({ method: 'PUT', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content_type: v.string(),
        created: v.optional(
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
        image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        image_height: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
        image_width: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        parent: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchExtrasImageAttachmentsId: oc
    .route({ method: 'PATCH', path: '/extras/image-attachments/{id}/', tags: ['extras'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        content_type: v.string(),
        created: v.optional(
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
        image: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        image_height: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
        image_width: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        parent: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.metadata({ readOnly: true })),
        ),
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
      v.object({
        id: v.optional(v.string()),
        user: v.optional(v.string()),
        user_name: v.optional(v.string()),
        request_id: v.optional(v.string()),
        action: v.optional(v.string()),
        changed_object_type: v.optional(v.string()),
        changed_object_id: v.optional(v.string()),
        object_repr: v.optional(v.string()),
        q: v.optional(v.string()),
        time: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        user__n: v.optional(v.string()),
        user_name__n: v.optional(v.string()),
        user_name__ic: v.optional(v.string()),
        user_name__nic: v.optional(v.string()),
        user_name__iew: v.optional(v.string()),
        user_name__niew: v.optional(v.string()),
        user_name__isw: v.optional(v.string()),
        user_name__nisw: v.optional(v.string()),
        user_name__ie: v.optional(v.string()),
        user_name__nie: v.optional(v.string()),
        action__n: v.optional(v.string()),
        changed_object_type__n: v.optional(v.string()),
        changed_object_id__n: v.optional(v.string()),
        changed_object_id__lte: v.optional(v.string()),
        changed_object_id__lt: v.optional(v.string()),
        changed_object_id__gte: v.optional(v.string()),
        changed_object_id__gt: v.optional(v.string()),
        object_repr__n: v.optional(v.string()),
        object_repr__ic: v.optional(v.string()),
        object_repr__nic: v.optional(v.string()),
        object_repr__iew: v.optional(v.string()),
        object_repr__niew: v.optional(v.string()),
        object_repr__isw: v.optional(v.string()),
        object_repr__nisw: v.optional(v.string()),
        object_repr__ie: v.optional(v.string()),
        object_repr__nie: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ObjectChangeSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
    .input(v.object({ id: v.string() })),
  postExtrasReportsIdRun: oc
    .route({
      method: 'POST',
      path: '/extras/reports/{id}/run/',
      tags: ['extras'],
      description:
        'Run a Report and create a new ReportResult, overwriting any previous result for the Report.',
      successStatus: 201,
    })
    .input(v.object({ id: v.string() })),
  getExtrasScripts: oc.route({ method: 'GET', path: '/extras/scripts/', tags: ['extras'] }),
  getExtrasScriptsId: oc
    .route({ method: 'GET', path: '/extras/scripts/{id}/', tags: ['extras'] })
    .input(v.object({ id: v.string() })),
  getExtrasTags: oc
    .route({
      method: 'GET',
      path: '/extras/tags/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        color: v.optional(v.string()),
        q: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        color__n: v.optional(v.string()),
        color__ic: v.optional(v.string()),
        color__nic: v.optional(v.string()),
        color__iew: v.optional(v.string()),
        color__niew: v.optional(v.string()),
        color__isw: v.optional(v.string()),
        color__nisw: v.optional(v.string()),
        color__ie: v.optional(v.string()),
        color__nie: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(TagSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(TagSchema),
  putExtrasTagsId: oc
    .route({ method: 'PUT', path: '/extras/tags/{id}/', tags: ['extras'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tagged_items: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
      }),
    )
    .output(TagSchema),
  deleteExtrasTagsId: oc
    .route({ method: 'DELETE', path: '/extras/tags/{id}/', tags: ['extras'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchExtrasTagsId: oc
    .route({ method: 'PATCH', path: '/extras/tags/{id}/', tags: ['extras'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        color: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{6}$/), v.minCodePoints(1), v.maxCodePoints(6)),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        tagged_items: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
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
      v.object({
        id: v.optional(v.string()),
        date_added: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        family: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        prefix: v.optional(v.string()),
        rir_id: v.optional(v.string()),
        rir: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        date_added__n: v.optional(v.string()),
        date_added__lte: v.optional(v.string()),
        date_added__lt: v.optional(v.string()),
        date_added__gte: v.optional(v.string()),
        date_added__gt: v.optional(v.string()),
        rir_id__n: v.optional(v.string()),
        rir__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(AggregateSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(AggregateSchema),
  putIpamAggregatesId: oc
    .route({ method: 'PUT', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(AggregateSchema),
  deleteIpamAggregatesId: oc
    .route({ method: 'DELETE', path: '/ipam/aggregates/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchIpamAggregatesId: oc
    .route({ method: 'PATCH', path: '/ipam/aggregates/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(AggregateSchema),
  getIpamIpAddresses: oc
    .route({
      method: 'GET',
      path: '/ipam/ip-addresses/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        dns_name: v.optional(v.string()),
        tenant_group_id: v.optional(v.string()),
        tenant_group: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        family: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        parent: v.optional(v.string()),
        address: v.optional(v.string()),
        mask_length: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        vrf_id: v.optional(v.string()),
        vrf: v.optional(v.string()),
        device: v.optional(v.string()),
        device_id: v.optional(v.string()),
        virtual_machine_id: v.optional(v.string()),
        virtual_machine: v.optional(v.string()),
        interface: v.optional(v.string()),
        interface_id: v.optional(v.string()),
        assigned_to_interface: v.optional(v.string()),
        status: v.optional(v.string()),
        role: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        dns_name__n: v.optional(v.string()),
        dns_name__ic: v.optional(v.string()),
        dns_name__nic: v.optional(v.string()),
        dns_name__iew: v.optional(v.string()),
        dns_name__niew: v.optional(v.string()),
        dns_name__isw: v.optional(v.string()),
        dns_name__nisw: v.optional(v.string()),
        dns_name__ie: v.optional(v.string()),
        dns_name__nie: v.optional(v.string()),
        tenant_group_id__n: v.optional(v.string()),
        tenant_group__n: v.optional(v.string()),
        tenant_id__n: v.optional(v.string()),
        tenant__n: v.optional(v.string()),
        vrf_id__n: v.optional(v.string()),
        vrf__n: v.optional(v.string()),
        virtual_machine_id__n: v.optional(v.string()),
        virtual_machine__n: v.optional(v.string()),
        interface__n: v.optional(v.string()),
        interface_id__n: v.optional(v.string()),
        status__n: v.optional(v.string()),
        role__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(IPAddressSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(IPAddressSchema),
  putIpamIpAddressesId: oc
    .route({ method: 'PUT', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(IPAddressSchema),
  deleteIpamIpAddressesId: oc
    .route({
      method: 'DELETE',
      path: '/ipam/ip-addresses/{id}/',
      tags: ['ipam'],
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchIpamIpAddressesId: oc
    .route({ method: 'PATCH', path: '/ipam/ip-addresses/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(IPAddressSchema),
  getIpamPrefixes: oc
    .route({
      method: 'GET',
      path: '/ipam/prefixes/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        is_pool: v.optional(v.string()),
        tenant_group_id: v.optional(v.string()),
        tenant_group: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        family: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        prefix: v.optional(v.string()),
        within: v.optional(v.string()),
        within_include: v.optional(v.string()),
        contains: v.optional(v.string()),
        mask_length: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        vrf_id: v.optional(v.string()),
        vrf: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        vlan_id: v.optional(v.string()),
        vlan_vid: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        role_id: v.optional(v.string()),
        role: v.optional(v.string()),
        status: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        tenant_group_id__n: v.optional(v.string()),
        tenant_group__n: v.optional(v.string()),
        tenant_id__n: v.optional(v.string()),
        tenant__n: v.optional(v.string()),
        vrf_id__n: v.optional(v.string()),
        vrf__n: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        vlan_id__n: v.optional(v.string()),
        role_id__n: v.optional(v.string()),
        role__n: v.optional(v.string()),
        status__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(PrefixSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PrefixSchema),
  putIpamPrefixesId: oc
    .route({ method: 'PUT', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(PrefixSchema),
  deleteIpamPrefixesId: oc
    .route({ method: 'DELETE', path: '/ipam/prefixes/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchIpamPrefixesId: oc
    .route({ method: 'PATCH', path: '/ipam/prefixes/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(AvailableIPSchema)),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        address: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
        ),
        family: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(v.array(AvailableIPSchema)),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(AvailablePrefixSchema)),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(v.array(AvailablePrefixSchema)),
  getIpamRirs: oc
    .route({
      method: 'GET',
      path: '/ipam/rirs/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        is_private: v.optional(v.string()),
        description: v.optional(v.string()),
        q: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RIRSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RIRSchema),
  putIpamRirsId: oc
    .route({ method: 'PUT', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(RIRSchema),
  deleteIpamRirsId: oc
    .route({ method: 'DELETE', path: '/ipam/rirs/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchIpamRirsId: oc
    .route({ method: 'PATCH', path: '/ipam/rirs/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(RIRSchema),
  getIpamRoles: oc
    .route({
      method: 'GET',
      path: '/ipam/roles/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        q: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(RoleSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(RoleSchema),
  putIpamRolesId: oc
    .route({ method: 'PUT', path: '/ipam/roles/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(RoleSchema),
  deleteIpamRolesId: oc
    .route({ method: 'DELETE', path: '/ipam/roles/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchIpamRolesId: oc
    .route({ method: 'PATCH', path: '/ipam/roles/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(RoleSchema),
  getIpamServices: oc
    .route({
      method: 'GET',
      path: '/ipam/services/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        protocol: v.optional(v.string()),
        port: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        virtual_machine_id: v.optional(v.string()),
        virtual_machine: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        protocol__n: v.optional(v.string()),
        port__n: v.optional(v.string()),
        port__lte: v.optional(v.string()),
        port__lt: v.optional(v.string()),
        port__gte: v.optional(v.string()),
        port__gt: v.optional(v.string()),
        device_id__n: v.optional(v.string()),
        device__n: v.optional(v.string()),
        virtual_machine_id__n: v.optional(v.string()),
        virtual_machine__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ServiceSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ServiceSchema),
  putIpamServicesId: oc
    .route({ method: 'PUT', path: '/ipam/services/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(ServiceSchema),
  deleteIpamServicesId: oc
    .route({ method: 'DELETE', path: '/ipam/services/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchIpamServicesId: oc
    .route({ method: 'PATCH', path: '/ipam/services/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(ServiceSchema),
  getIpamVlanGroups: oc
    .route({
      method: 'GET',
      path: '/ipam/vlan-groups/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        description: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(VLANGroupSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(VLANGroupSchema),
  putIpamVlanGroupsId: oc
    .route({ method: 'PUT', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(VLANGroupSchema),
  deleteIpamVlanGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/ipam/vlan-groups/{id}/',
      tags: ['ipam'],
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchIpamVlanGroupsId: oc
    .route({ method: 'PATCH', path: '/ipam/vlan-groups/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(VLANGroupSchema),
  getIpamVlans: oc
    .route({
      method: 'GET',
      path: '/ipam/vlans/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        vid: v.optional(v.string()),
        name: v.optional(v.string()),
        tenant_group_id: v.optional(v.string()),
        tenant_group: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        group_id: v.optional(v.string()),
        group: v.optional(v.string()),
        role_id: v.optional(v.string()),
        role: v.optional(v.string()),
        status: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        vid__n: v.optional(v.string()),
        vid__lte: v.optional(v.string()),
        vid__lt: v.optional(v.string()),
        vid__gte: v.optional(v.string()),
        vid__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        tenant_group_id__n: v.optional(v.string()),
        tenant_group__n: v.optional(v.string()),
        tenant_id__n: v.optional(v.string()),
        tenant__n: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        group_id__n: v.optional(v.string()),
        group__n: v.optional(v.string()),
        role_id__n: v.optional(v.string()),
        role__n: v.optional(v.string()),
        status__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(VLANSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(VLANSchema),
  putIpamVlansId: oc
    .route({ method: 'PUT', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(VLANSchema),
  deleteIpamVlansId: oc
    .route({ method: 'DELETE', path: '/ipam/vlans/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchIpamVlansId: oc
    .route({ method: 'PATCH', path: '/ipam/vlans/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(VLANSchema),
  getIpamVrfs: oc
    .route({
      method: 'GET',
      path: '/ipam/vrfs/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        rd: v.optional(v.string()),
        enforce_unique: v.optional(v.string()),
        tenant_group_id: v.optional(v.string()),
        tenant_group: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        rd__n: v.optional(v.string()),
        rd__ic: v.optional(v.string()),
        rd__nic: v.optional(v.string()),
        rd__iew: v.optional(v.string()),
        rd__niew: v.optional(v.string()),
        rd__isw: v.optional(v.string()),
        rd__nisw: v.optional(v.string()),
        rd__ie: v.optional(v.string()),
        rd__nie: v.optional(v.string()),
        tenant_group_id__n: v.optional(v.string()),
        tenant_group__n: v.optional(v.string()),
        tenant_id__n: v.optional(v.string()),
        tenant__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(VRFSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(VRFSchema),
  putIpamVrfsId: oc
    .route({ method: 'PUT', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(VRFSchema),
  deleteIpamVrfsId: oc
    .route({ method: 'DELETE', path: '/ipam/vrfs/{id}/', tags: ['ipam'], successStatus: 204 })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchIpamVrfsId: oc
    .route({ method: 'PATCH', path: '/ipam/vrfs/{id}/', tags: ['ipam'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        q: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(SecretRoleSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(SecretRoleSchema),
  putSecretsSecretRolesId: oc
    .route({ method: 'PUT', path: '/secrets/secret-roles/{id}/', tags: ['secrets'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        secret_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchSecretsSecretRolesId: oc
    .route({ method: 'PATCH', path: '/secrets/secret-roles/{id}/', tags: ['secrets'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        secret_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(SecretRoleSchema),
  getSecretsSecrets: oc
    .route({ method: 'GET', path: '/secrets/secrets/', tags: ['secrets'] })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        role_id: v.optional(v.string()),
        role: v.optional(v.string()),
        device_id: v.optional(v.string()),
        device: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        role_id__n: v.optional(v.string()),
        role__n: v.optional(v.string()),
        device_id__n: v.optional(v.string()),
        device__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(SecretSchema),
      }),
    ),
  postSecretsSecrets: oc
    .route({ method: 'POST', path: '/secrets/secrets/', tags: ['secrets'], successStatus: 201 })
    .input(WritableSecretSchema)
    .output(SecretSchema),
  getSecretsSecretsId: oc
    .route({ method: 'GET', path: '/secrets/secrets/{id}/', tags: ['secrets'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(SecretSchema),
  putSecretsSecretsId: oc
    .route({ method: 'PUT', path: '/secrets/secrets/{id}/', tags: ['secrets'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        device: v.pipe(v.number(), v.integer()),
        hash: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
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
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        plaintext: v.pipe(v.string(), v.minCodePoints(1)),
        role: v.pipe(v.number(), v.integer()),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchSecretsSecretsId: oc
    .route({ method: 'PATCH', path: '/secrets/secrets/{id}/', tags: ['secrets'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        device: v.pipe(v.number(), v.integer()),
        hash: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ readOnly: true })),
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
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        plaintext: v.pipe(v.string(), v.minCodePoints(1)),
        role: v.pipe(v.number(), v.integer()),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        description: v.optional(v.string()),
        q: v.optional(v.string()),
        parent_id: v.optional(v.string()),
        parent: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        parent_id__n: v.optional(v.string()),
        parent__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(TenantGroupSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(TenantGroupSchema),
  putTenancyTenantGroupsId: oc
    .route({ method: 'PUT', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        tenant_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchTenancyTenantGroupsId: oc
    .route({ method: 'PATCH', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        tenant_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        group_id: v.optional(v.string()),
        group: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        group_id__n: v.optional(v.string()),
        group__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(TenantSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(TenantSchema),
  putTenancyTenantsId: oc
    .route({ method: 'PUT', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        cluster_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
        prefix_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        site_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        vlan_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        vrf_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchTenancyTenantsId: oc
    .route({ method: 'PATCH', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        cluster_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        device_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
        prefix_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        rack_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        site_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        virtualmachine_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        vlan_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        vrf_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        description: v.optional(v.string()),
        q: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ClusterGroupSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(ClusterGroupSchema),
  deleteVirtualizationClusterGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/virtualization/cluster-groups/{id}/',
      tags: ['virtualization'],
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(ClusterGroupSchema),
  getVirtualizationClusterTypes: oc
    .route({
      method: 'GET',
      path: '/virtualization/cluster-types/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        slug: v.optional(v.string()),
        description: v.optional(v.string()),
        q: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        slug__n: v.optional(v.string()),
        slug__ic: v.optional(v.string()),
        slug__nic: v.optional(v.string()),
        slug__iew: v.optional(v.string()),
        slug__niew: v.optional(v.string()),
        slug__isw: v.optional(v.string()),
        slug__nisw: v.optional(v.string()),
        slug__ie: v.optional(v.string()),
        slug__nie: v.optional(v.string()),
        description__n: v.optional(v.string()),
        description__ic: v.optional(v.string()),
        description__nic: v.optional(v.string()),
        description__iew: v.optional(v.string()),
        description__niew: v.optional(v.string()),
        description__isw: v.optional(v.string()),
        description__nisw: v.optional(v.string()),
        description__ie: v.optional(v.string()),
        description__nie: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ClusterTypeSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ClusterTypeSchema),
  putVirtualizationClusterTypesId: oc
    .route({ method: 'PUT', path: '/virtualization/cluster-types/{id}/', tags: ['virtualization'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(ClusterTypeSchema),
  deleteVirtualizationClusterTypesId: oc
    .route({
      method: 'DELETE',
      path: '/virtualization/cluster-types/{id}/',
      tags: ['virtualization'],
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(ClusterTypeSchema),
  getVirtualizationClusters: oc
    .route({
      method: 'GET',
      path: '/virtualization/clusters/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        tenant_group_id: v.optional(v.string()),
        tenant_group: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        group_id: v.optional(v.string()),
        group: v.optional(v.string()),
        type_id: v.optional(v.string()),
        type: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        tenant_group_id__n: v.optional(v.string()),
        tenant_group__n: v.optional(v.string()),
        tenant_id__n: v.optional(v.string()),
        tenant__n: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        group_id__n: v.optional(v.string()),
        group__n: v.optional(v.string()),
        type_id__n: v.optional(v.string()),
        type__n: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ClusterSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ClusterSchema),
  putVirtualizationClustersId: oc
    .route({ method: 'PUT', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(ClusterSchema),
  deleteVirtualizationClustersId: oc
    .route({
      method: 'DELETE',
      path: '/virtualization/clusters/{id}/',
      tags: ['virtualization'],
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchVirtualizationClustersId: oc
    .route({ method: 'PATCH', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(ClusterSchema),
  getVirtualizationInterfaces: oc
    .route({
      method: 'GET',
      path: '/virtualization/interfaces/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        enabled: v.optional(v.string()),
        mtu: v.optional(v.string()),
        q: v.optional(v.string()),
        virtual_machine_id: v.optional(v.string()),
        virtual_machine: v.optional(v.string()),
        mac_address: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        mtu__n: v.optional(v.string()),
        mtu__lte: v.optional(v.string()),
        mtu__lt: v.optional(v.string()),
        mtu__gte: v.optional(v.string()),
        mtu__gt: v.optional(v.string()),
        virtual_machine_id__n: v.optional(v.string()),
        virtual_machine__n: v.optional(v.string()),
        mac_address__n: v.optional(v.string()),
        mac_address__ic: v.optional(v.string()),
        mac_address__nic: v.optional(v.string()),
        mac_address__iew: v.optional(v.string()),
        mac_address__niew: v.optional(v.string()),
        mac_address__isw: v.optional(v.string()),
        mac_address__nisw: v.optional(v.string()),
        mac_address__ie: v.optional(v.string()),
        mac_address__nie: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(VirtualMachineInterfaceSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(VirtualMachineInterfaceSchema),
  putVirtualizationInterfacesId: oc
    .route({ method: 'PUT', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(VirtualMachineInterfaceSchema),
  deleteVirtualizationInterfacesId: oc
    .route({
      method: 'DELETE',
      path: '/virtualization/interfaces/{id}/',
      tags: ['virtualization'],
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  patchVirtualizationInterfacesId: oc
    .route({ method: 'PATCH', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(VirtualMachineInterfaceSchema),
  getVirtualizationVirtualMachines: oc
    .route({
      method: 'GET',
      path: '/virtualization/virtual-machines/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        cluster: v.optional(v.string()),
        vcpus: v.optional(v.string()),
        memory: v.optional(v.string()),
        disk: v.optional(v.string()),
        local_context_data: v.optional(v.string()),
        tenant_group_id: v.optional(v.string()),
        tenant_group: v.optional(v.string()),
        tenant_id: v.optional(v.string()),
        tenant: v.optional(v.string()),
        created: v.optional(v.string()),
        created__gte: v.optional(v.string()),
        created__lte: v.optional(v.string()),
        last_updated: v.optional(v.string()),
        last_updated__gte: v.optional(v.string()),
        last_updated__lte: v.optional(v.string()),
        q: v.optional(v.string()),
        status: v.optional(v.string()),
        cluster_group_id: v.optional(v.string()),
        cluster_group: v.optional(v.string()),
        cluster_type_id: v.optional(v.string()),
        cluster_type: v.optional(v.string()),
        cluster_id: v.optional(v.string()),
        region_id: v.optional(v.string()),
        region: v.optional(v.string()),
        site_id: v.optional(v.string()),
        site: v.optional(v.string()),
        role_id: v.optional(v.string()),
        role: v.optional(v.string()),
        platform_id: v.optional(v.string()),
        platform: v.optional(v.string()),
        mac_address: v.optional(v.string()),
        tag: v.optional(v.string()),
        id__n: v.optional(v.string()),
        id__lte: v.optional(v.string()),
        id__lt: v.optional(v.string()),
        id__gte: v.optional(v.string()),
        id__gt: v.optional(v.string()),
        name__n: v.optional(v.string()),
        name__ic: v.optional(v.string()),
        name__nic: v.optional(v.string()),
        name__iew: v.optional(v.string()),
        name__niew: v.optional(v.string()),
        name__isw: v.optional(v.string()),
        name__nisw: v.optional(v.string()),
        name__ie: v.optional(v.string()),
        name__nie: v.optional(v.string()),
        cluster__n: v.optional(v.string()),
        vcpus__n: v.optional(v.string()),
        vcpus__lte: v.optional(v.string()),
        vcpus__lt: v.optional(v.string()),
        vcpus__gte: v.optional(v.string()),
        vcpus__gt: v.optional(v.string()),
        memory__n: v.optional(v.string()),
        memory__lte: v.optional(v.string()),
        memory__lt: v.optional(v.string()),
        memory__gte: v.optional(v.string()),
        memory__gt: v.optional(v.string()),
        disk__n: v.optional(v.string()),
        disk__lte: v.optional(v.string()),
        disk__lt: v.optional(v.string()),
        disk__gte: v.optional(v.string()),
        disk__gt: v.optional(v.string()),
        tenant_group_id__n: v.optional(v.string()),
        tenant_group__n: v.optional(v.string()),
        tenant_id__n: v.optional(v.string()),
        tenant__n: v.optional(v.string()),
        status__n: v.optional(v.string()),
        cluster_group_id__n: v.optional(v.string()),
        cluster_group__n: v.optional(v.string()),
        cluster_type_id__n: v.optional(v.string()),
        cluster_type__n: v.optional(v.string()),
        cluster_id__n: v.optional(v.string()),
        region_id__n: v.optional(v.string()),
        region__n: v.optional(v.string()),
        site_id__n: v.optional(v.string()),
        site__n: v.optional(v.string()),
        role_id__n: v.optional(v.string()),
        role__n: v.optional(v.string()),
        platform_id__n: v.optional(v.string()),
        platform__n: v.optional(v.string()),
        mac_address__n: v.optional(v.string()),
        mac_address__ic: v.optional(v.string()),
        mac_address__nic: v.optional(v.string()),
        mac_address__iew: v.optional(v.string()),
        mac_address__niew: v.optional(v.string()),
        mac_address__isw: v.optional(v.string()),
        mac_address__nisw: v.optional(v.string()),
        mac_address__ie: v.optional(v.string()),
        mac_address__nie: v.optional(v.string()),
        tag__n: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(VirtualMachineWithConfigContextSchema),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(VirtualMachineWithConfigContextSchema),
  deleteVirtualizationVirtualMachinesId: oc
    .route({
      method: 'DELETE',
      path: '/virtualization/virtual-machines/{id}/',
      tags: ['virtualization'],
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        custom_fields: v.optional(v.optional(v.object({}), {})),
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
    .output(VirtualMachineWithConfigContextSchema),
}
