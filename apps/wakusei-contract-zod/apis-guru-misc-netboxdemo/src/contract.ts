import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        term_side: z.string().exactOptional(),
        port_speed: z.string().exactOptional(),
        upstream_speed: z.string().exactOptional(),
        xconnect_id: z.string().exactOptional(),
        q: z.string().exactOptional(),
        circuit_id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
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
        circuit_id__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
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
  getCircuitsCircuitTerminationsId: oc
    .route({
      method: 'GET',
      path: '/circuits/circuit-terminations/{id}/',
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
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
  putCircuitsCircuitTerminationsId: oc
    .route({ method: 'PUT', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cable: NestedCableSchema.exactOptional(),
        circuit: z.int(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        port_speed: z.int().min(0).max(2147483647),
        pp_info: z.string().max(100).exactOptional(),
        site: z.int(),
        term_side: z.enum(['A', 'Z']),
        upstream_speed: z
          .int()
          .min(0)
          .max(2147483647)
          .nullable()
          .meta({ description: 'Upstream speed, if different from port speed' })
          .exactOptional(),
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
        cable: NestedCableSchema.exactOptional(),
        circuit: z.int(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        port_speed: z.int().min(0).max(2147483647),
        pp_info: z.string().max(100).exactOptional(),
        site: z.int(),
        term_side: z.enum(['A', 'Z']),
        upstream_speed: z
          .int()
          .min(0)
          .max(2147483647)
          .nullable()
          .meta({ description: 'Upstream speed, if different from port speed' })
          .exactOptional(),
        xconnect_id: z.string().max(50).exactOptional(),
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
  getCircuitsCircuitTypesId: oc
    .route({
      method: 'GET',
      path: '/circuits/circuit-types/{id}/',
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
    })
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
      z.object({
        id: z.string().exactOptional(),
        cid: z.string().exactOptional(),
        install_date: z.string().exactOptional(),
        commit_rate: z.string().exactOptional(),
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
        provider_id: z.string().exactOptional(),
        provider: z.string().exactOptional(),
        type_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        status: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        tag: z.string().exactOptional(),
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
        install_date__n: z.string().exactOptional(),
        install_date__lte: z.string().exactOptional(),
        install_date__lt: z.string().exactOptional(),
        install_date__gte: z.string().exactOptional(),
        install_date__gt: z.string().exactOptional(),
        commit_rate__n: z.string().exactOptional(),
        commit_rate__lte: z.string().exactOptional(),
        commit_rate__lt: z.string().exactOptional(),
        commit_rate__gte: z.string().exactOptional(),
        commit_rate__gt: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        provider_id__n: z.string().exactOptional(),
        provider__n: z.string().exactOptional(),
        type_id__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  getCircuitsCircuitsId: oc
    .route({
      method: 'GET',
      path: '/circuits/circuits/{id}/',
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
    })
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
        cid: z.string().min(1).max(50),
        comments: z.string().exactOptional(),
        commit_rate: z.int().min(0).max(2147483647).nullable().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        install_date: z.iso.date().nullable().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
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
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        termination_a: z.string().meta({ readOnly: true }).exactOptional(),
        termination_z: z.string().meta({ readOnly: true }).exactOptional(),
        type: z.int(),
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
        cid: z.string().min(1).max(50),
        comments: z.string().exactOptional(),
        commit_rate: z.int().min(0).max(2147483647).nullable().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        install_date: z.iso.date().nullable().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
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
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        termination_a: z.string().meta({ readOnly: true }).exactOptional(),
        termination_z: z.string().meta({ readOnly: true }).exactOptional(),
        type: z.int(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        asn: z.string().exactOptional(),
        account: z.string().exactOptional(),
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
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        asn__n: z.string().exactOptional(),
        asn__lte: z.string().exactOptional(),
        asn__lt: z.string().exactOptional(),
        asn__gte: z.string().exactOptional(),
        asn__gt: z.string().exactOptional(),
        account__n: z.string().exactOptional(),
        account__ic: z.string().exactOptional(),
        account__nic: z.string().exactOptional(),
        account__iew: z.string().exactOptional(),
        account__niew: z.string().exactOptional(),
        account__isw: z.string().exactOptional(),
        account__nisw: z.string().exactOptional(),
        account__ie: z.string().exactOptional(),
        account__nie: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
        admin_contact: z.string().exactOptional(),
        asn: z
          .int()
          .min(1)
          .max(4294967295)
          .nullable()
          .meta({ description: '32-bit autonomous system number' })
          .exactOptional(),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        noc_contact: z.string().exactOptional(),
        portal_url: z.url().max(200).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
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
        admin_contact: z.string().exactOptional(),
        asn: z
          .int()
          .min(1)
          .max(4294967295)
          .nullable()
          .meta({ description: '32-bit autonomous system number' })
          .exactOptional(),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        noc_contact: z.string().exactOptional(),
        portal_url: z.url().max(200).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.string().exactOptional(),
        label: z.string().exactOptional(),
        length: z.string().exactOptional(),
        length_unit: z.string().exactOptional(),
        q: z.string().exactOptional(),
        type: z.string().exactOptional(),
        status: z.string().exactOptional(),
        color: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        rack: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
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
        length__n: z.string().exactOptional(),
        length__lte: z.string().exactOptional(),
        length__lt: z.string().exactOptional(),
        length__gte: z.string().exactOptional(),
        length__gt: z.string().exactOptional(),
        length_unit__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        color__n: z.string().exactOptional(),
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
  getDcimCablesId: oc
    .route({
      method: 'GET',
      path: '/dcim/cables/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        label: z.string().max(100).exactOptional(),
        length: z.int().min(0).max(32767).nullable().exactOptional(),
        length_unit: z.enum(['m', 'cm', 'ft', 'in']).exactOptional(),
        status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
        termination_a: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        termination_a_id: z.int().min(0).max(2147483647),
        termination_a_type: z.string(),
        termination_b: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        termination_b_id: z.int().min(0).max(2147483647),
        termination_b_type: z.string(),
        type: z
          .enum([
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
          ])
          .exactOptional(),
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
        color: z
          .string()
          .regex(/^[0-9a-f]{6}$/)
          .max(6)
          .exactOptional(),
        label: z.string().max(100).exactOptional(),
        length: z.int().min(0).max(32767).nullable().exactOptional(),
        length_unit: z.enum(['m', 'cm', 'ft', 'in']).exactOptional(),
        status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
        termination_a: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        termination_a_id: z.int().min(0).max(2147483647),
        termination_a_type: z.string(),
        termination_b: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        termination_b_id: z.int().min(0).max(2147483647),
        termination_b_type: z.string(),
        type: z
          .enum([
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
          ])
          .exactOptional(),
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
  getDcimConsoleConnections: oc
    .route({ method: 'GET', path: '/dcim/console-connections/', tags: ['dcim'] })
    .input(
      z.object({
        name: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        connection_status__n: z.string().exactOptional(),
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
  getDcimConsolePortTemplates: oc
    .route({
      method: 'GET',
      path: '/dcim/console-port-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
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
  getDcimConsolePortTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/console-port-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: z.int(),
        name: z.string().min(1).max(50),
        type: z
          .enum([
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
          ])
          .exactOptional(),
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
        device_type: z.int(),
        name: z.string().min(1).max(50),
        type: z
          .enum([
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
          ])
          .exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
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
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        connection_status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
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
  getDcimConsolePortsId: oc
    .route({
      method: 'GET',
      path: '/dcim/console-ports/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimConsolePortsId: oc
    .route({ method: 'PUT', path: '/dcim/console-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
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
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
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
    .route({
      method: 'GET',
      path: '/dcim/console-server-port-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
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
  getDcimConsoleServerPortTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/console-server-port-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: z.int(),
        name: z.string().min(1).max(50),
        type: z
          .enum([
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
          ])
          .exactOptional(),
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
        device_type: z.int(),
        name: z.string().min(1).max(50),
        type: z
          .enum([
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
          ])
          .exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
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
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        connection_status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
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
  getDcimConsoleServerPortsId: oc
    .route({
      method: 'GET',
      path: '/dcim/console-server-ports/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimConsoleServerPortsId: oc
    .route({ method: 'PUT', path: '/dcim/console-server-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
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
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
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
    .route({
      method: 'GET',
      path: '/dcim/device-bay-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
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
        devicetype_id__n: z.string().exactOptional(),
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
  getDcimDeviceBayTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/device-bay-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: z.int(),
        name: z.string().min(1).max(50),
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
        device_type: z.int(),
        name: z.string().min(1).max(50),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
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
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  getDcimDeviceBaysId: oc
    .route({
      method: 'GET',
      path: '/dcim/device-bays/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        installed_device: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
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
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        installed_device: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        color: z.string().exactOptional(),
        vm_role: z.string().exactOptional(),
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
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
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
  getDcimDeviceRolesId: oc
    .route({
      method: 'GET',
      path: '/dcim/device-roles/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vm_role: z
          .boolean()
          .meta({ description: 'Virtual machines may be assigned to this role' })
          .exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        part_number: z.string().exactOptional(),
        u_height: z.string().exactOptional(),
        is_full_depth: z.string().exactOptional(),
        subdevice_role: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        console_ports: z.string().exactOptional(),
        console_server_ports: z.string().exactOptional(),
        power_ports: z.string().exactOptional(),
        power_outlets: z.string().exactOptional(),
        interfaces: z.string().exactOptional(),
        pass_through_ports: z.string().exactOptional(),
        device_bays: z.string().exactOptional(),
        tag: z.string().exactOptional(),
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
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        part_number__n: z.string().exactOptional(),
        part_number__ic: z.string().exactOptional(),
        part_number__nic: z.string().exactOptional(),
        part_number__iew: z.string().exactOptional(),
        part_number__niew: z.string().exactOptional(),
        part_number__isw: z.string().exactOptional(),
        part_number__nisw: z.string().exactOptional(),
        part_number__ie: z.string().exactOptional(),
        part_number__nie: z.string().exactOptional(),
        u_height__n: z.string().exactOptional(),
        u_height__lte: z.string().exactOptional(),
        u_height__lt: z.string().exactOptional(),
        u_height__gte: z.string().exactOptional(),
        u_height__gt: z.string().exactOptional(),
        subdevice_role__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  getDcimDeviceTypesId: oc
    .route({
      method: 'GET',
      path: '/dcim/device-types/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        front_image: z.url().meta({ readOnly: true }).exactOptional(),
        is_full_depth: z
          .boolean()
          .meta({ description: 'Device consumes both front and rear rack faces' })
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        manufacturer: z.int(),
        model: z.string().min(1).max(50),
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
          .max(50),
        subdevice_role: z
          .enum(['parent', 'child'])
          .meta({
            description:
              'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
          })
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        u_height: z.int().min(0).max(32767).exactOptional(),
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
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        front_image: z.url().meta({ readOnly: true }).exactOptional(),
        is_full_depth: z
          .boolean()
          .meta({ description: 'Device consumes both front and rear rack faces' })
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        manufacturer: z.int(),
        model: z.string().min(1).max(50),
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
          .max(50),
        subdevice_role: z
          .enum(['parent', 'child'])
          .meta({
            description:
              'Parent devices house child devices in device bays. Leave blank if this device type is neither a parent nor a child.',
          })
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        u_height: z.int().min(0).max(32767).exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        face: z.string().exactOptional(),
        position: z.string().exactOptional(),
        vc_position: z.string().exactOptional(),
        vc_priority: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        local_context_data: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        device_type_id: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        platform_id: z.string().exactOptional(),
        platform: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        rack_group_id: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        cluster_id: z.string().exactOptional(),
        model: z.string().exactOptional(),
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
        device_bays: z.string().exactOptional(),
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
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        face__n: z.string().exactOptional(),
        position__n: z.string().exactOptional(),
        position__lte: z.string().exactOptional(),
        position__lt: z.string().exactOptional(),
        position__gte: z.string().exactOptional(),
        position__gt: z.string().exactOptional(),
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
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
        device_type_id__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        platform_id__n: z.string().exactOptional(),
        platform__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        rack_group_id__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        cluster_id__n: z.string().exactOptional(),
        model__n: z.string().exactOptional(),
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
        virtual_chassis_id__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  getDcimDevicesId: oc
    .route({
      method: 'GET',
      path: '/dcim/devices/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this device' })
          .exactOptional(),
        cluster: z.int().nullable().exactOptional(),
        comments: z.string().exactOptional(),
        config_context: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device_role: z.int(),
        device_type: z.int(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        face: z.enum(['front', 'rear']).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        local_context_data: z.string().nullable().exactOptional(),
        name: z.string().max(64).nullable().exactOptional(),
        parent_device: NestedDeviceSchema.exactOptional(),
        platform: z.int().nullable().exactOptional(),
        position: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'The lowest-numbered unit occupied by the device' })
          .exactOptional(),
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
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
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
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this device' })
          .exactOptional(),
        cluster: z.int().nullable().exactOptional(),
        comments: z.string().exactOptional(),
        config_context: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device_role: z.int(),
        device_type: z.int(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        face: z.enum(['front', 'rear']).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        local_context_data: z.string().nullable().exactOptional(),
        name: z.string().max(64).nullable().exactOptional(),
        parent_device: NestedDeviceSchema.exactOptional(),
        platform: z.int().nullable().exactOptional(),
        position: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'The lowest-numbered unit occupied by the device' })
          .exactOptional(),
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
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        vc_position: z.int().min(0).max(255).nullable().exactOptional(),
        vc_priority: z.int().min(0).max(255).nullable().exactOptional(),
        virtual_chassis: z.int().nullable().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .route({
      method: 'GET',
      path: '/dcim/front-port-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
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
  getDcimFrontPortTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/front-port-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: z.int(),
        name: z.string().min(1).max(64),
        rear_port: z.int(),
        rear_port_position: z.int().min(1).max(64).default(1).exactOptional(),
        type: z.enum([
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
        device_type: z.int(),
        name: z.string().min(1).max(64),
        rear_port: z.int(),
        rear_port_position: z.int().min(1).max(64).default(1).exactOptional(),
        type: z.enum([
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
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
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  getDcimFrontPortsId: oc
    .route({
      method: 'GET',
      path: '/dcim/front-ports/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimFrontPortsId: oc
    .route({ method: 'PUT', path: '/dcim/front-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cable: NestedCableSchema.exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(64),
        rear_port: z.int(),
        rear_port_position: z.int().min(1).max(64).default(1).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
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
        cable: NestedCableSchema.exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(64),
        rear_port: z.int(),
        rear_port_position: z.int().min(1).max(64).default(1).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(FrontPortSchema),
  getDcimInterfaceConnections: oc
    .route({ method: 'GET', path: '/dcim/interface-connections/', tags: ['dcim'] })
    .input(
      z.object({
        connection_status: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        connection_status__n: z.string().exactOptional(),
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
        results: z.array(InterfaceConnectionSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        mgmt_only: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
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
  getDcimInterfaceTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/interface-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: z.int(),
        mgmt_only: z.boolean().exactOptional(),
        name: z.string().min(1).max(64),
        type: z.enum([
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
        device_type: z.int(),
        mgmt_only: z.boolean().exactOptional(),
        name: z.string().min(1).max(64),
        type: z.enum([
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        type: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        mtu: z.string().exactOptional(),
        mgmt_only: z.string().exactOptional(),
        mode: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        kind: z.string().exactOptional(),
        lag_id: z.string().exactOptional(),
        mac_address: z.string().exactOptional(),
        vlan_id: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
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
        connection_status__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        mtu__n: z.string().exactOptional(),
        mtu__lte: z.string().exactOptional(),
        mtu__lt: z.string().exactOptional(),
        mtu__gte: z.string().exactOptional(),
        mtu__gt: z.string().exactOptional(),
        mode__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
        lag_id__n: z.string().exactOptional(),
        mac_address__n: z.string().exactOptional(),
        mac_address__ic: z.string().exactOptional(),
        mac_address__nic: z.string().exactOptional(),
        mac_address__iew: z.string().exactOptional(),
        mac_address__niew: z.string().exactOptional(),
        mac_address__isw: z.string().exactOptional(),
        mac_address__nisw: z.string().exactOptional(),
        mac_address__ie: z.string().exactOptional(),
        mac_address__nie: z.string().exactOptional(),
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
        results: z.array(DeviceInterfaceSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(DeviceInterfaceSchema),
  putDcimInterfacesId: oc
    .route({ method: 'PUT', path: '/dcim/interfaces/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        enabled: z.boolean().exactOptional(),
        lag: z.int().nullable().exactOptional(),
        mac_address: z.string().nullable().exactOptional(),
        mgmt_only: z
          .boolean()
          .meta({ description: 'This interface is used only for out-of-band management' })
          .exactOptional(),
        mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
        mtu: z.int().min(1).max(65536).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        tagged_vlans: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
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
        untagged_vlan: z.int().nullable().exactOptional(),
      }),
    )
    .output(DeviceInterfaceSchema),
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
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        count_ipaddresses: z.int().meta({ readOnly: true }).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        enabled: z.boolean().exactOptional(),
        lag: z.int().nullable().exactOptional(),
        mac_address: z.string().nullable().exactOptional(),
        mgmt_only: z
          .boolean()
          .meta({ description: 'This interface is used only for out-of-band management' })
          .exactOptional(),
        mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
        mtu: z.int().min(1).max(65536).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        tagged_vlans: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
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
        untagged_vlan: z.int().nullable().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        part_id: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        discovered: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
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
        part_id__n: z.string().exactOptional(),
        part_id__ic: z.string().exactOptional(),
        part_id__nic: z.string().exactOptional(),
        part_id__iew: z.string().exactOptional(),
        part_id__niew: z.string().exactOptional(),
        part_id__isw: z.string().exactOptional(),
        part_id__nisw: z.string().exactOptional(),
        part_id__ie: z.string().exactOptional(),
        part_id__nie: z.string().exactOptional(),
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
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
  getDcimInventoryItemsId: oc
    .route({
      method: 'GET',
      path: '/dcim/inventory-items/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this item' })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        discovered: z
          .boolean()
          .meta({ description: 'This item was automatically discovered' })
          .exactOptional(),
        manufacturer: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        part_id: z
          .string()
          .max(50)
          .meta({ description: 'Manufacturer-assigned part identifier' })
          .exactOptional(),
        serial: z.string().max(50).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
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
        asset_tag: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'A unique tag used to identify this item' })
          .exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        discovered: z
          .boolean()
          .meta({ description: 'This item was automatically discovered' })
          .exactOptional(),
        manufacturer: z.int().nullable().exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        part_id: z
          .string()
          .max(50)
          .meta({ description: 'Manufacturer-assigned part identifier' })
          .exactOptional(),
        serial: z.string().max(50).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
  getDcimManufacturersId: oc
    .route({
      method: 'GET',
      path: '/dcim/manufacturers/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        description: z.string().max(200).exactOptional(),
        devicetype_count: z.int().meta({ readOnly: true }).exactOptional(),
        inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        platform_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
        description: z.string().max(200).exactOptional(),
        devicetype_count: z.int().meta({ readOnly: true }).exactOptional(),
        inventoryitem_count: z.int().meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
        platform_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        napalm_driver: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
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
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        napalm_driver__n: z.string().exactOptional(),
        napalm_driver__ic: z.string().exactOptional(),
        napalm_driver__nic: z.string().exactOptional(),
        napalm_driver__iew: z.string().exactOptional(),
        napalm_driver__niew: z.string().exactOptional(),
        napalm_driver__isw: z.string().exactOptional(),
        napalm_driver__nisw: z.string().exactOptional(),
        napalm_driver__ie: z.string().exactOptional(),
        napalm_driver__nie: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        manufacturer_id__n: z.string().exactOptional(),
        manufacturer__n: z.string().exactOptional(),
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
  getDcimPlatformsId: oc
    .route({
      method: 'GET',
      path: '/dcim/platforms/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        manufacturer: z
          .int()
          .nullable()
          .meta({
            description: 'Optionally limit this platform to devices of a certain manufacturer',
          })
          .exactOptional(),
        name: z.string().min(1).max(100),
        napalm_args: z
          .string()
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
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        manufacturer: z
          .int()
          .nullable()
          .meta({
            description: 'Optionally limit this platform to devices of a certain manufacturer',
          })
          .exactOptional(),
        name: z.string().min(1).max(100),
        napalm_args: z
          .string()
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
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(PlatformSchema),
  getDcimPowerConnections: oc
    .route({ method: 'GET', path: '/dcim/power-connections/', tags: ['dcim'] })
    .input(
      z.object({
        name: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        connection_status__n: z.string().exactOptional(),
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
  getDcimPowerFeeds: oc
    .route({
      method: 'GET',
      path: '/dcim/power-feeds/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        power_panel_id: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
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
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        power_panel_id__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  getDcimPowerFeedsId: oc
    .route({
      method: 'GET',
      path: '/dcim/power-feeds/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimPowerFeedsId: oc
    .route({ method: 'PUT', path: '/dcim/power-feeds/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        amperage: z.int().min(1).max(32767).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        max_utilization: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum permissible draw (percentage)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        phase: z.enum(['single-phase', 'three-phase']).exactOptional(),
        power_panel: z.int(),
        rack: z.int().nullable().exactOptional(),
        status: z.enum(['offline', 'active', 'planned', 'failed']).exactOptional(),
        supply: z.enum(['ac', 'dc']).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum(['primary', 'redundant']).exactOptional(),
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
        amperage: z.int().min(1).max(32767).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        max_utilization: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum permissible draw (percentage)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        phase: z.enum(['single-phase', 'three-phase']).exactOptional(),
        power_panel: z.int(),
        rack: z.int().nullable().exactOptional(),
        status: z.enum(['offline', 'active', 'planned', 'failed']).exactOptional(),
        supply: z.enum(['ac', 'dc']).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum(['primary', 'redundant']).exactOptional(),
        voltage: z.int().min(-32768).max(32767).exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        feed_leg: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
        feed_leg__n: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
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
  getDcimPowerOutletTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/power-outlet-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: z.int(),
        feed_leg: z
          .enum(['A', 'B', 'C'])
          .meta({ description: 'Phase (for three-phase feeds)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        power_port: z.int().nullable().exactOptional(),
        type: z
          .enum([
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
          ])
          .exactOptional(),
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
        device_type: z.int(),
        feed_leg: z
          .enum(['A', 'B', 'C'])
          .meta({ description: 'Phase (for three-phase feeds)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        power_port: z.int().nullable().exactOptional(),
        type: z
          .enum([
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
          ])
          .exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        feed_leg: z.string().exactOptional(),
        description: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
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
        connection_status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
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
  getDcimPowerOutletsId: oc
    .route({
      method: 'GET',
      path: '/dcim/power-outlets/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimPowerOutletsId: oc
    .route({ method: 'PUT', path: '/dcim/power-outlets/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        feed_leg: z
          .enum(['A', 'B', 'C'])
          .meta({ description: 'Phase (for three-phase feeds)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        power_port: z.int().nullable().exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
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
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        feed_leg: z
          .enum(['A', 'B', 'C'])
          .meta({ description: 'Phase (for three-phase feeds)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        power_port: z.int().nullable().exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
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
    .route({
      method: 'GET',
      path: '/dcim/power-panels/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        rack_group_id: z.string().exactOptional(),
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
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        rack_group_id__n: z.string().exactOptional(),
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
  getDcimPowerPanelsId: oc
    .route({
      method: 'GET',
      path: '/dcim/power-panels/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        name: z.string().min(1).max(50),
        powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_group: z.int().nullable().exactOptional(),
        site: z.int(),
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
        name: z.string().min(1).max(50),
        powerfeed_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_group: z.int().nullable().exactOptional(),
        site: z.int(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        maximum_draw: z.string().exactOptional(),
        allocated_draw: z.string().exactOptional(),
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
        devicetype_id__n: z.string().exactOptional(),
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
  getDcimPowerPortTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/power-port-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: z.int(),
        maximum_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Maximum power draw (watts)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        type: z
          .enum([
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
          ])
          .exactOptional(),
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
        device_type: z.int(),
        maximum_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Maximum power draw (watts)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        type: z
          .enum([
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
          ])
          .exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        maximum_draw: z.string().exactOptional(),
        allocated_draw: z.string().exactOptional(),
        description: z.string().exactOptional(),
        connection_status: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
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
        connection_status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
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
  getDcimPowerPortsId: oc
    .route({
      method: 'GET',
      path: '/dcim/power-ports/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimPowerPortsId: oc
    .route({ method: 'PUT', path: '/dcim/power-ports/{id}/', tags: ['dcim'] })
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
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        maximum_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Maximum power draw (watts)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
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
        allocated_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Allocated power draw (watts)' })
          .exactOptional(),
        cable: NestedCableSchema.exactOptional(),
        connected_endpoint: z
          .record(z.string(), z.string())
          .meta({
            description: '\nReturn the appropriate serializer for the type of connected object.\n',
            readOnly: true,
          })
          .exactOptional(),
        connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
        connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        maximum_draw: z
          .int()
          .min(1)
          .max(32767)
          .nullable()
          .meta({ description: 'Maximum power draw (watts)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'Physical port type' })
          .exactOptional(),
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
  getDcimRackGroups: oc
    .route({
      method: 'GET',
      path: '/dcim/rack-groups/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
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
        results: z.array(RackGroupSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(RackGroupSchema),
  putDcimRackGroupsId: oc
    .route({ method: 'PUT', path: '/dcim/rack-groups/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site: z.int(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchDcimRackGroupsId: oc
    .route({ method: 'PATCH', path: '/dcim/rack-groups/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site: z.int(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
      z.object({
        id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        q: z.string().exactOptional(),
        rack_id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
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
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        rack_id__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        user_id__n: z.string().exactOptional(),
        user__n: z.string().exactOptional(),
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
  getDcimRackReservationsId: oc
    .route({
      method: 'GET',
      path: '/dcim/rack-reservations/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        description: z.string().min(1).max(200),
        rack: z.int(),
        tenant: z.int().nullable().exactOptional(),
        units: z.array(z.int().min(0).max(32767)),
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
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        description: z.string().min(1).max(200),
        rack: z.int(),
        tenant: z.int().nullable().exactOptional(),
        units: z.array(z.int().min(0).max(32767)),
        user: z.int(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        color: z.string().exactOptional(),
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
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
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
  getDcimRackRolesId: oc
    .route({
      method: 'GET',
      path: '/dcim/rack-roles/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        facility_id: z.string().exactOptional(),
        asset_tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        width: z.string().exactOptional(),
        u_height: z.string().exactOptional(),
        desc_units: z.string().exactOptional(),
        outer_width: z.string().exactOptional(),
        outer_depth: z.string().exactOptional(),
        outer_unit: z.string().exactOptional(),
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
        status: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        serial: z.string().exactOptional(),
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
        facility_id__n: z.string().exactOptional(),
        facility_id__ic: z.string().exactOptional(),
        facility_id__nic: z.string().exactOptional(),
        facility_id__iew: z.string().exactOptional(),
        facility_id__niew: z.string().exactOptional(),
        facility_id__isw: z.string().exactOptional(),
        facility_id__nisw: z.string().exactOptional(),
        facility_id__ie: z.string().exactOptional(),
        facility_id__nie: z.string().exactOptional(),
        asset_tag__n: z.string().exactOptional(),
        asset_tag__ic: z.string().exactOptional(),
        asset_tag__nic: z.string().exactOptional(),
        asset_tag__iew: z.string().exactOptional(),
        asset_tag__niew: z.string().exactOptional(),
        asset_tag__isw: z.string().exactOptional(),
        asset_tag__nisw: z.string().exactOptional(),
        asset_tag__ie: z.string().exactOptional(),
        asset_tag__nie: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        width__n: z.string().exactOptional(),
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
        status__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  getDcimRacksId: oc
    .route({
      method: 'GET',
      path: '/dcim/racks/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        desc_units: z
          .boolean()
          .meta({ description: 'Units are numbered top-to-bottom' })
          .exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        facility_id: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'Locally-assigned identifier' })
          .exactOptional(),
        group: z.int().nullable().meta({ description: 'Assigned group' }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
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
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z
          .enum(['2-post-frame', '4-post-frame', '4-post-cabinet', 'wall-frame', 'wall-cabinet'])
          .exactOptional(),
        u_height: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Height in rack units' })
          .exactOptional(),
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
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        desc_units: z
          .boolean()
          .meta({ description: 'Units are numbered top-to-bottom' })
          .exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        facility_id: z
          .string()
          .max(50)
          .nullable()
          .meta({ description: 'Locally-assigned identifier' })
          .exactOptional(),
        group: z.int().nullable().meta({ description: 'Assigned group' }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(50),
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
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z
          .enum(['2-post-frame', '4-post-frame', '4-post-cabinet', 'wall-frame', 'wall-cabinet'])
          .exactOptional(),
        u_height: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Height in rack units' })
          .exactOptional(),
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
    .route({
      method: 'GET',
      path: '/dcim/rear-port-templates/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        positions: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
        positions__n: z.string().exactOptional(),
        positions__lte: z.string().exactOptional(),
        positions__lt: z.string().exactOptional(),
        positions__gte: z.string().exactOptional(),
        positions__gt: z.string().exactOptional(),
        devicetype_id__n: z.string().exactOptional(),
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
  getDcimRearPortTemplatesId: oc
    .route({
      method: 'GET',
      path: '/dcim/rear-port-templates/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        device_type: z.int(),
        name: z.string().min(1).max(64),
        positions: z.int().min(1).max(64).exactOptional(),
        type: z.enum([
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
        device_type: z.int(),
        name: z.string().min(1).max(64),
        positions: z.int().min(1).max(64).exactOptional(),
        type: z.enum([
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        positions: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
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
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  getDcimRearPortsId: oc
    .route({
      method: 'GET',
      path: '/dcim/rear-ports/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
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
  putDcimRearPortsId: oc
    .route({ method: 'PUT', path: '/dcim/rear-ports/{id}/', tags: ['dcim'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        cable: NestedCableSchema.exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(64),
        positions: z.int().min(1).max(64).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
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
        cable: NestedCableSchema.exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int(),
        name: z.string().min(1).max(64),
        positions: z.int().min(1).max(64).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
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
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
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
  getDcimRegionsId: oc
    .route({
      method: 'GET',
      path: '/dcim/regions/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        facility: z.string().exactOptional(),
        asn: z.string().exactOptional(),
        latitude: z.string().exactOptional(),
        longitude: z.string().exactOptional(),
        contact_name: z.string().exactOptional(),
        contact_phone: z.string().exactOptional(),
        contact_email: z.string().exactOptional(),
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
        status: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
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
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        facility__n: z.string().exactOptional(),
        facility__ic: z.string().exactOptional(),
        facility__nic: z.string().exactOptional(),
        facility__iew: z.string().exactOptional(),
        facility__niew: z.string().exactOptional(),
        facility__isw: z.string().exactOptional(),
        facility__nisw: z.string().exactOptional(),
        facility__ie: z.string().exactOptional(),
        facility__nie: z.string().exactOptional(),
        asn__n: z.string().exactOptional(),
        asn__lte: z.string().exactOptional(),
        asn__lt: z.string().exactOptional(),
        asn__gte: z.string().exactOptional(),
        asn__gt: z.string().exactOptional(),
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
        contact_name__n: z.string().exactOptional(),
        contact_name__ic: z.string().exactOptional(),
        contact_name__nic: z.string().exactOptional(),
        contact_name__iew: z.string().exactOptional(),
        contact_name__niew: z.string().exactOptional(),
        contact_name__isw: z.string().exactOptional(),
        contact_name__nisw: z.string().exactOptional(),
        contact_name__ie: z.string().exactOptional(),
        contact_name__nie: z.string().exactOptional(),
        contact_phone__n: z.string().exactOptional(),
        contact_phone__ic: z.string().exactOptional(),
        contact_phone__nic: z.string().exactOptional(),
        contact_phone__iew: z.string().exactOptional(),
        contact_phone__niew: z.string().exactOptional(),
        contact_phone__isw: z.string().exactOptional(),
        contact_phone__nisw: z.string().exactOptional(),
        contact_phone__ie: z.string().exactOptional(),
        contact_phone__nie: z.string().exactOptional(),
        contact_email__n: z.string().exactOptional(),
        contact_email__ic: z.string().exactOptional(),
        contact_email__nic: z.string().exactOptional(),
        contact_email__iew: z.string().exactOptional(),
        contact_email__niew: z.string().exactOptional(),
        contact_email__isw: z.string().exactOptional(),
        contact_email__nisw: z.string().exactOptional(),
        contact_email__ie: z.string().exactOptional(),
        contact_email__nie: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  getDcimSitesId: oc
    .route({
      method: 'GET',
      path: '/dcim/sites/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        asn: z
          .int()
          .min(1)
          .max(4294967295)
          .nullable()
          .meta({ description: '32-bit autonomous system number' })
          .exactOptional(),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        contact_email: z.email().max(254).exactOptional(),
        contact_name: z.string().max(50).exactOptional(),
        contact_phone: z.string().max(20).exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        facility: z
          .string()
          .max(50)
          .meta({ description: 'Local facility ID or description' })
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        latitude: z
          .string()
          .nullable()
          .meta({ description: 'GPS coordinate (latitude)' })
          .exactOptional(),
        longitude: z
          .string()
          .nullable()
          .meta({ description: 'GPS coordinate (longitude)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        physical_address: z.string().max(200).exactOptional(),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        region: z.int().nullable().exactOptional(),
        shipping_address: z.string().max(200).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        status: z.enum(['active', 'planned', 'retired']).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        time_zone: z.string().exactOptional(),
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
        asn: z
          .int()
          .min(1)
          .max(4294967295)
          .nullable()
          .meta({ description: '32-bit autonomous system number' })
          .exactOptional(),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        contact_email: z.email().max(254).exactOptional(),
        contact_name: z.string().max(50).exactOptional(),
        contact_phone: z.string().max(20).exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        facility: z
          .string()
          .max(50)
          .meta({ description: 'Local facility ID or description' })
          .exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        latitude: z
          .string()
          .nullable()
          .meta({ description: 'GPS coordinate (latitude)' })
          .exactOptional(),
        longitude: z
          .string()
          .nullable()
          .meta({ description: 'GPS coordinate (longitude)' })
          .exactOptional(),
        name: z.string().min(1).max(50),
        physical_address: z.string().max(200).exactOptional(),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        region: z.int().nullable().exactOptional(),
        shipping_address: z.string().max(200).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        status: z.enum(['active', 'planned', 'retired']).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        time_zone: z.string().exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        tag: z.string().exactOptional(),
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
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  getDcimVirtualChassisId: oc
    .route({
      method: 'GET',
      path: '/dcim/virtual-chassis/{id}/',
      tags: ['dcim'],
      description: 'Call to super to allow for caching',
    })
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
        domain: z.string().max(30).exactOptional(),
        master: z.int(),
        member_count: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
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
        domain: z.string().max(30).exactOptional(),
        master: z.int(),
        member_count: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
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
    .input(z.object({ id: z.string() })),
  getExtrasConfigContexts: oc
    .route({
      method: 'GET',
      path: '/extras/config-contexts/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        is_active: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        platform_id: z.string().exactOptional(),
        platform: z.string().exactOptional(),
        cluster_group_id: z.string().exactOptional(),
        cluster_group: z.string().exactOptional(),
        cluster_id: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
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
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        platform_id__n: z.string().exactOptional(),
        platform__n: z.string().exactOptional(),
        cluster_group_id__n: z.string().exactOptional(),
        cluster_group__n: z.string().exactOptional(),
        cluster_id__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  getExtrasConfigContextsId: oc
    .route({
      method: 'GET',
      path: '/extras/config-contexts/{id}/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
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
        clusters: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        data: z.string(),
        description: z.string().max(200).exactOptional(),
        is_active: z.boolean().exactOptional(),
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
        sites: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z
          .array(z.string().regex(/^[-a-zA-Z0-9_]+$/))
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
        clusters: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        data: z.string(),
        description: z.string().max(200).exactOptional(),
        is_active: z.boolean().exactOptional(),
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
        sites: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z
          .array(z.string().regex(/^[-a-zA-Z0-9_]+$/))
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
        weight: z.int().min(0).max(32767).exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        name: z.string().exactOptional(),
        template_language: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        content_type__n: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        template_language__n: z.string().exactOptional(),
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
        content_type: z.string(),
        description: z.string().max(200).exactOptional(),
        file_extension: z
          .string()
          .max(15)
          .meta({ description: 'Extension to append to the rendered filename' })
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
              'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          }),
        template_language: z.enum(['django', 'jinja2']).exactOptional(),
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
        content_type: z.string(),
        description: z.string().max(200).exactOptional(),
        file_extension: z
          .string()
          .max(15)
          .meta({ description: 'Extension to append to the rendered filename' })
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
              'The list of objects being exported is passed as a context variable named <code>queryset</code>.',
          }),
        template_language: z.enum(['django', 'jinja2']).exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        name: z.string().exactOptional(),
        template_language: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        template_language__n: z.string().exactOptional(),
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
        results: z.array(GraphSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(GraphSchema),
  putExtrasGraphsId: oc
    .route({ method: 'PUT', path: '/extras/graphs/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        link: z.url().max(200).exactOptional(),
        name: z.string().min(1).max(100),
        source: z.string().min(1).max(500),
        template_language: z.enum(['django', 'jinja2']).exactOptional(),
        type: z.string(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(GraphSchema),
  deleteExtrasGraphsId: oc
    .route({ method: 'DELETE', path: '/extras/graphs/{id}/', tags: ['extras'], successStatus: 204 })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchExtrasGraphsId: oc
    .route({ method: 'PATCH', path: '/extras/graphs/{id}/', tags: ['extras'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        link: z.url().max(200).exactOptional(),
        name: z.string().min(1).max(100),
        source: z.string().min(1).max(500),
        template_language: z.enum(['django', 'jinja2']).exactOptional(),
        type: z.string(),
        weight: z.int().min(0).max(32767).exactOptional(),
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
      z.object({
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
  getExtrasImageAttachmentsId: oc
    .route({
      method: 'GET',
      path: '/extras/image-attachments/{id}/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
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
        created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        image: z.url().meta({ readOnly: true }).exactOptional(),
        image_height: z.int().min(0).max(32767),
        image_width: z.int().min(0).max(32767),
        name: z.string().max(50).exactOptional(),
        object_id: z.int().min(0).max(2147483647),
        parent: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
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
        created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        image: z.url().meta({ readOnly: true }).exactOptional(),
        image_height: z.int().min(0).max(32767),
        image_width: z.int().min(0).max(32767),
        name: z.string().max(50).exactOptional(),
        object_id: z.int().min(0).max(2147483647),
        parent: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        user: z.string().exactOptional(),
        user_name: z.string().exactOptional(),
        request_id: z.string().exactOptional(),
        action: z.string().exactOptional(),
        changed_object_type: z.string().exactOptional(),
        changed_object_id: z.string().exactOptional(),
        object_repr: z.string().exactOptional(),
        q: z.string().exactOptional(),
        time: z.string().exactOptional(),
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
        action__n: z.string().exactOptional(),
        changed_object_type__n: z.string().exactOptional(),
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
        'Run a Report and create a new ReportResult, overwriting any previous result for the Report.',
      successStatus: 201,
    })
    .input(z.object({ id: z.string() })),
  getExtrasScripts: oc.route({ method: 'GET', path: '/extras/scripts/', tags: ['extras'] }),
  getExtrasScriptsId: oc
    .route({ method: 'GET', path: '/extras/scripts/{id}/', tags: ['extras'] })
    .input(z.object({ id: z.string() })),
  getExtrasTags: oc
    .route({
      method: 'GET',
      path: '/extras/tags/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        color: z.string().exactOptional(),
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
        color__n: z.string().exactOptional(),
        color__ic: z.string().exactOptional(),
        color__nic: z.string().exactOptional(),
        color__iew: z.string().exactOptional(),
        color__niew: z.string().exactOptional(),
        color__isw: z.string().exactOptional(),
        color__nisw: z.string().exactOptional(),
        color__ie: z.string().exactOptional(),
        color__nie: z.string().exactOptional(),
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
  getExtrasTagsId: oc
    .route({
      method: 'GET',
      path: '/extras/tags/{id}/',
      tags: ['extras'],
      description: 'Call to super to allow for caching',
    })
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tagged_items: z.int().meta({ readOnly: true }).exactOptional(),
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tagged_items: z.int().meta({ readOnly: true }).exactOptional(),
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
  getIpamAggregatesId: oc
    .route({
      method: 'GET',
      path: '/ipam/aggregates/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
    .output(AggregateSchema),
  getIpamIpAddresses: oc
    .route({
      method: 'GET',
      path: '/ipam/ip-addresses/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
  getIpamIpAddressesId: oc
    .route({
      method: 'GET',
      path: '/ipam/ip-addresses/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
    .output(IPAddressSchema),
  getIpamPrefixes: oc
    .route({
      method: 'GET',
      path: '/ipam/prefixes/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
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
  getIpamPrefixesId: oc
    .route({
      method: 'GET',
      path: '/ipam/prefixes/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
      description:
        'A convenience method for returning available IP addresses within a prefix. By default, the number of IPs\nreturned will be equivalent to PAGINATE_COUNT. An arbitrary limit (up to MAX_PAGE_SIZE, if set) may be passed,\nhowever results will not be paginated.\n\nThe advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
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
    .output(z.array(AvailableIPSchema)),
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
      summary: 'A convenience method for returning available child prefixes within a parent.',
      description:
        'The advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
      successStatus: 201,
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(z.array(AvailablePrefixSchema)),
  getIpamRirs: oc
    .route({
      method: 'GET',
      path: '/ipam/rirs/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
  getIpamRirsId: oc
    .route({
      method: 'GET',
      path: '/ipam/rirs/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
    .output(RIRSchema),
  getIpamRoles: oc
    .route({
      method: 'GET',
      path: '/ipam/roles/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
  getIpamRolesId: oc
    .route({
      method: 'GET',
      path: '/ipam/roles/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
    .output(RoleSchema),
  getIpamServices: oc
    .route({
      method: 'GET',
      path: '/ipam/services/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
  getIpamServicesId: oc
    .route({
      method: 'GET',
      path: '/ipam/services/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
    .output(ServiceSchema),
  getIpamVlanGroups: oc
    .route({
      method: 'GET',
      path: '/ipam/vlan-groups/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
    .output(VLANGroupSchema),
  getIpamVlans: oc
    .route({
      method: 'GET',
      path: '/ipam/vlans/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
  getIpamVlansId: oc
    .route({
      method: 'GET',
      path: '/ipam/vlans/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
    .output(VLANSchema),
  getIpamVrfs: oc
    .route({
      method: 'GET',
      path: '/ipam/vrfs/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
  getIpamVrfsId: oc
    .route({
      method: 'GET',
      path: '/ipam/vrfs/{id}/',
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
    })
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
        results: z.array(SecretRoleSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(SecretRoleSchema),
  putSecretsSecretRolesId: oc
    .route({ method: 'PUT', path: '/secrets/secret-roles/{id}/', tags: ['secrets'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        secret_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchSecretsSecretRolesId: oc
    .route({ method: 'PATCH', path: '/secrets/secret-roles/{id}/', tags: ['secrets'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        secret_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
      }),
    )
    .output(SecretRoleSchema),
  getSecretsSecrets: oc
    .route({ method: 'GET', path: '/secrets/secrets/', tags: ['secrets'] })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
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
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
        results: z.array(SecretSchema),
      }),
    ),
  postSecretsSecrets: oc
    .route({ method: 'POST', path: '/secrets/secrets/', tags: ['secrets'], successStatus: 201 })
    .input(WritableSecretSchema)
    .output(SecretSchema),
  getSecretsSecretsId: oc
    .route({ method: 'GET', path: '/secrets/secrets/{id}/', tags: ['secrets'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(SecretSchema),
  putSecretsSecretsId: oc
    .route({ method: 'PUT', path: '/secrets/secrets/{id}/', tags: ['secrets'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device: z.int(),
        hash: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().max(100).exactOptional(),
        plaintext: z.string().min(1),
        role: z.int(),
        tags: z.array(z.string().min(1)).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  patchSecretsSecretsId: oc
    .route({ method: 'PATCH', path: '/secrets/secrets/{id}/', tags: ['secrets'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device: z.int(),
        hash: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().max(100).exactOptional(),
        plaintext: z.string().min(1),
        role: z.int(),
        tags: z.array(z.string().min(1)).exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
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
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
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
  getTenancyTenantGroupsId: oc
    .route({
      method: 'GET',
      path: '/tenancy/tenant-groups/{id}/',
      tags: ['tenancy'],
      description: 'Call to super to allow for caching',
    })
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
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
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  getTenancyTenantsId: oc
    .route({
      method: 'GET',
      path: '/tenancy/tenants/{id}/',
      tags: ['tenancy'],
      description: 'Call to super to allow for caching',
    })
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
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(30),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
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
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(30),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
        vrf_count: z.int().meta({ readOnly: true }).exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
  getVirtualizationClusterGroupsId: oc
    .route({
      method: 'GET',
      path: '/virtualization/cluster-groups/{id}/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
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
  getVirtualizationClusterTypesId: oc
    .route({
      method: 'GET',
      path: '/virtualization/cluster-types/{id}/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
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
      z.object({
        id: z.string().exactOptional(),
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
        type_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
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
        type_id__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  getVirtualizationClustersId: oc
    .route({
      method: 'GET',
      path: '/virtualization/clusters/{id}/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
    })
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
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(100),
        site: z.int().nullable().exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z.int(),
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
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(100),
        site: z.int().nullable().exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z.int(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        enabled: z.string().exactOptional(),
        mtu: z.string().exactOptional(),
        q: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
        mac_address: z.string().exactOptional(),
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
        mtu__n: z.string().exactOptional(),
        mtu__lte: z.string().exactOptional(),
        mtu__lt: z.string().exactOptional(),
        mtu__gte: z.string().exactOptional(),
        mtu__gt: z.string().exactOptional(),
        virtual_machine_id__n: z.string().exactOptional(),
        virtual_machine__n: z.string().exactOptional(),
        mac_address__n: z.string().exactOptional(),
        mac_address__ic: z.string().exactOptional(),
        mac_address__nic: z.string().exactOptional(),
        mac_address__iew: z.string().exactOptional(),
        mac_address__niew: z.string().exactOptional(),
        mac_address__isw: z.string().exactOptional(),
        mac_address__nisw: z.string().exactOptional(),
        mac_address__ie: z.string().exactOptional(),
        mac_address__nie: z.string().exactOptional(),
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
        results: z.array(VirtualMachineInterfaceSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(VirtualMachineInterfaceSchema),
  putVirtualizationInterfacesId: oc
    .route({ method: 'PUT', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        description: z.string().max(200).exactOptional(),
        enabled: z.boolean().exactOptional(),
        mac_address: z.string().nullable().exactOptional(),
        mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
        mtu: z.int().min(1).max(65536).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        tagged_vlans: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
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
        untagged_vlan: z.int().nullable().exactOptional(),
        virtual_machine: z.int().nullable().exactOptional(),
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
        description: z.string().max(200).exactOptional(),
        enabled: z.boolean().exactOptional(),
        mac_address: z.string().nullable().exactOptional(),
        mode: z.enum(['access', 'tagged', 'tagged-all']).exactOptional(),
        mtu: z.int().min(1).max(65536).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        tagged_vlans: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        type: z.enum([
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
        untagged_vlan: z.int().nullable().exactOptional(),
        virtual_machine: z.int().nullable().exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        cluster: z.string().exactOptional(),
        vcpus: z.string().exactOptional(),
        memory: z.string().exactOptional(),
        disk: z.string().exactOptional(),
        local_context_data: z.string().exactOptional(),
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
        status: z.string().exactOptional(),
        cluster_group_id: z.string().exactOptional(),
        cluster_group: z.string().exactOptional(),
        cluster_type_id: z.string().exactOptional(),
        cluster_type: z.string().exactOptional(),
        cluster_id: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        platform_id: z.string().exactOptional(),
        platform: z.string().exactOptional(),
        mac_address: z.string().exactOptional(),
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
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        cluster_group_id__n: z.string().exactOptional(),
        cluster_group__n: z.string().exactOptional(),
        cluster_type_id__n: z.string().exactOptional(),
        cluster_type__n: z.string().exactOptional(),
        cluster_id__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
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
        tag__n: z.string().exactOptional(),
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
  getVirtualizationVirtualMachinesId: oc
    .route({
      method: 'GET',
      path: '/virtualization/virtual-machines/{id}/',
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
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
        cluster: z.int(),
        comments: z.string().exactOptional(),
        config_context: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        disk: z.int().min(0).max(2147483647).nullable().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        local_context_data: z.string().nullable().exactOptional(),
        memory: z.int().min(0).max(2147483647).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        platform: z.int().nullable().exactOptional(),
        primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
        primary_ip4: z.int().nullable().exactOptional(),
        primary_ip6: z.int().nullable().exactOptional(),
        role: z.int().nullable().exactOptional(),
        site: z.string().meta({ readOnly: true }).exactOptional(),
        status: z
          .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        vcpus: z.int().min(0).max(32767).nullable().exactOptional(),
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
        cluster: z.int(),
        comments: z.string().exactOptional(),
        config_context: z.record(z.string(), z.string()).meta({ readOnly: true }).exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        disk: z.int().min(0).max(2147483647).nullable().exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        local_context_data: z.string().nullable().exactOptional(),
        memory: z.int().min(0).max(2147483647).nullable().exactOptional(),
        name: z.string().min(1).max(64),
        platform: z.int().nullable().exactOptional(),
        primary_ip: z.string().meta({ readOnly: true }).exactOptional(),
        primary_ip4: z.int().nullable().exactOptional(),
        primary_ip6: z.int().nullable().exactOptional(),
        role: z.int().nullable().exactOptional(),
        site: z.string().meta({ readOnly: true }).exactOptional(),
        status: z
          .enum(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning'])
          .exactOptional(),
        tags: z.array(z.string().min(1)).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        vcpus: z.int().min(0).max(32767).nullable().exactOptional(),
      }),
    )
    .output(VirtualMachineWithConfigContextSchema),
}
