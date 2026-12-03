import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddressSchema,
  AuthTokenListSchema,
  AuthTokenSchema,
  BGPSessionInputAddressFamilySchema,
  BatchSchema,
  BatchesListSchema,
  BgpConfigRequestInputDeploymentTypeSchema,
  BgpConfigSchema,
  BgpDynamicNeighborListSchema,
  BgpDynamicNeighborSchema,
  BgpSessionListSchema,
  BgpSessionNeighborsSchema,
  BgpSessionSchema,
  CapacityCheckPerFacilityListSchema,
  CapacityCheckPerMetroListSchema,
  CapacityInputSchema,
  CapacityListSchema,
  CreateEmailInputSchema,
  CreateSelfServiceReservationRequestPeriodSchema,
  DeviceActionInputTypeSchema,
  DeviceHealthRollupSchema,
  DeviceListSchema,
  DeviceSchema,
  DeviceUsageListSchema,
  EmailInputSchema,
  EmailSchema,
  EventListSchema,
  EventSchema,
  FacilityListSchema,
  FindFacilitiesIncludeParameterInnerSchema,
  FindIPAddressById200ResponseSchema,
  FindIPAvailabilitiesCidrParameterSchema,
  FindIPReservationsTypesParameterInnerSchema,
  FindMetalGatewayById200ResponseSchema,
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindOrganizationsPersonalParameterSchema,
  FindPlansTypeParameterSchema,
  FindProjectHardwareReservationsProvisionableParameterSchema,
  FindProjectHardwareReservationsStateParameterSchema,
  FindTrafficBucketParameterSchema,
  FindTrafficDirectionParameterSchema,
  FindTrafficIntervalParameterSchema,
  FindTrafficTimeframeParameterSchema,
  FirmwareSetListResponseSchema,
  FirmwareSetResponseSchema,
  GlobalBgpRangeListSchema,
  HardwareReservationListSchema,
  HardwareReservationSchema,
  IPAssignmentListSchema,
  IPAssignmentSchema,
  IPAvailabilitiesListSchema,
  IPReservationListSchema,
  InstancesBatchCreateInputBatchesInnerSchema,
  InterconnectionListSchema,
  InterconnectionModeSchema,
  InterconnectionPortListSchema,
  InterconnectionPortSchema,
  InterconnectionSchema,
  InvitationListSchema,
  InvitationRolesInnerSchema,
  InvitationSchema,
  InvoiceListSchema,
  InvoiceSchema,
  LicenseListSchema,
  LicenseSchema,
  MembershipListSchema,
  MembershipSchema,
  MetadataSchema,
  MetalGatewayListSchema,
  MetroListSchema,
  MetroSchema,
  NewPasswordSchema,
  OperatingSystemListSchema,
  OrganizationListSchema,
  OrganizationSchema,
  PaymentMethodListSchema,
  PaymentMethodSchema,
  PlanListSchema,
  PortConvertLayer3InputRequestIpsInnerSchema,
  PortSchema,
  PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema,
  PortVlanAssignmentBatchListSchema,
  PortVlanAssignmentBatchSchema,
  PortVlanAssignmentListSchema,
  PortVlanAssignmentSchema,
  ProjectCreateFromRootInputTypeSchema,
  ProjectListSchema,
  ProjectSchema,
  ProjectUsageListSchema,
  RecoveryCodeListSchema,
  RequestIPReservation201ResponseSchema,
  SSHKeyListSchema,
  SSHKeySchema,
  SelfServiceReservationItemRequestSchema,
  SelfServiceReservationListSchema,
  SelfServiceReservationResponseSchema,
  SpotMarketPricesListSchema,
  SpotMarketPricesPerMetroListSchema,
  SpotMarketRequestCreateInputInstanceParametersSchema,
  SpotMarketRequestListSchema,
  SpotMarketRequestSchema,
  SpotPricesHistoryReportSchema,
  SupportRequestInputSchema,
  TransferRequestListSchema,
  TransferRequestSchema,
  UserListSchema,
  UserSchema,
  UserdataSchema,
  VirtualCircuitListSchema,
  VirtualCircuitSchema,
  VirtualNetworkListSchema,
  VirtualNetworkSchema,
  VrfIpReservationListSchema,
  VrfIpReservationSchema,
  VrfListSchema,
  VrfRouteListSchema,
  VrfRouteSchema,
  VrfSchema,
} from './components'

export const contract = {
  deleteApiKeysId: oc
    .route({
      method: 'DELETE',
      path: '/api-keys/{id}',
      tags: ['Authentication'],
      summary: 'Delete the API key',
      description: 'Deletes the API key.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  getBatchesId: oc
    .route({
      method: 'GET',
      path: '/batches/{id}',
      tags: ['Batches'],
      summary: 'Retrieve a Batch',
      description: 'Returns a Batch',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BatchSchema),
  deleteBatchesId: oc
    .route({
      method: 'DELETE',
      path: '/batches/{id}',
      tags: ['Batches'],
      summary: 'Delete the Batch',
      description: 'Deletes the Batch.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(
      z.object({
        id: z.uuid(),
        remove_associated_instances: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getBgpSessionsId: oc
    .route({
      method: 'GET',
      path: '/bgp/sessions/{id}',
      tags: ['BGP'],
      summary: 'Retrieve a BGP session',
      description: 'Returns a BGP session',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BgpSessionSchema),
  putBgpSessionsId: oc
    .route({
      method: 'PUT',
      path: '/bgp/sessions/{id}',
      tags: ['BGP'],
      summary: 'Update the BGP session',
      description:
        'Updates the BGP session by either enabling or disabling the default route functionality.',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() })),
  deleteBgpSessionsId: oc
    .route({
      method: 'DELETE',
      path: '/bgp/sessions/{id}',
      tags: ['BGP'],
      summary: 'Delete the BGP session',
      description: 'Deletes the BGP session.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  getBgpDynamicNeighborsId: oc
    .route({
      method: 'GET',
      path: '/bgp-dynamic-neighbors/{id}',
      tags: ['VRFs'],
      summary: 'Retrieve a BGP Dynamic Neighbor',
      description: 'Return a single BGP Dynamic Neighbor resource',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BgpDynamicNeighborSchema),
  deleteBgpDynamicNeighborsId: oc
    .route({
      method: 'DELETE',
      path: '/bgp-dynamic-neighbors/{id}',
      tags: ['VRFs'],
      summary: 'Delete a VRF BGP Dynamic Neighbor',
      description: 'Trigger the removal of a BGP Neighbor range from a VRF',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BgpDynamicNeighborSchema),
  getCapacity: oc
    .route({
      method: 'GET',
      path: '/capacity',
      tags: ['Capacity'],
      summary: 'View capacity',
      description: 'Returns a list of facilities and plans with their current capacity.',
      successDescription: 'ok',
    })
    .output(CapacityListSchema),
  postCapacity: oc
    .route({
      method: 'POST',
      path: '/capacity',
      tags: ['Capacity'],
      summary: 'Check capacity',
      description: 'Validates if a deploy can be fulfilled.',
      deprecated: true,
      successDescription: 'ok',
    })
    .input(CapacityInputSchema)
    .output(CapacityCheckPerFacilityListSchema),
  getCapacityMetros: oc
    .route({
      method: 'GET',
      path: '/capacity/metros',
      tags: ['Capacity'],
      summary: 'View capacity for metros',
      description: 'Returns a list of metros and plans with their current capacity.',
      successDescription: 'ok',
    })
    .output(CapacityListSchema),
  postCapacityMetros: oc
    .route({
      method: 'POST',
      path: '/capacity/metros',
      tags: ['Capacity'],
      summary: 'Check capacity for a metro',
      description: 'Validates if a deploy can be fulfilled in a metro.',
      successDescription: 'ok',
    })
    .input(CapacityInputSchema)
    .output(CapacityCheckPerMetroListSchema),
  getConnectionsConnectionId: oc
    .route({
      method: 'GET',
      path: '/connections/{connection_id}',
      tags: ['Interconnections'],
      summary: 'Get interconnection',
      description: 'Get the details of a interconnection',
      successDescription: 'ok',
    })
    .input(
      z.object({
        connection_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(InterconnectionSchema),
  putConnectionsConnectionId: oc
    .route({
      method: 'PUT',
      path: '/connections/{connection_id}',
      tags: ['Interconnections'],
      summary: 'Update interconnection',
      description: 'Update the details of a interconnection',
      successDescription: 'ok',
    })
    .input(
      z.object({
        connection_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        contact_email: z.string().exactOptional(),
        description: z.string().exactOptional(),
        mode: InterconnectionModeSchema.exactOptional(),
        name: z.string().exactOptional(),
        redundancy: z
          .string()
          .meta({
            description:
              "Updating from 'redundant' to 'primary' will remove a secondary port, while updating from 'primary' to 'redundant' will add one.",
          })
          .exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(InterconnectionSchema),
  deleteConnectionsConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/connections/{connection_id}',
      tags: ['Interconnections'],
      summary: 'Delete interconnection',
      description: 'Delete a interconnection, its associated ports and virtual circuits.',
      successStatus: 202,
      successDescription: 'accepted',
    })
    .input(
      z.object({
        connection_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(InterconnectionSchema),
  getConnectionsConnectionIdEvents: oc
    .route({
      method: 'GET',
      path: '/connections/{connection_id}/events',
      tags: ['Events'],
      summary: 'Retrieve interconnection events',
      description: 'Returns a list of the interconnection events',
      successDescription: 'ok',
    })
    .input(
      z.object({
        connection_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(EventListSchema),
  getConnectionsConnectionIdPorts: oc
    .route({
      method: 'GET',
      path: '/connections/{connection_id}/ports',
      tags: ['Interconnections'],
      summary: "List a interconnection's ports",
      description: 'List the ports associated to an interconnection.',
      successDescription: 'ok',
    })
    .input(z.object({ connection_id: z.uuid() }))
    .output(InterconnectionPortListSchema),
  getConnectionsConnectionIdVirtualCircuits: oc
    .route({
      method: 'GET',
      path: '/connections/{connection_id}/virtual-circuits',
      tags: ['Interconnections'],
      summary: "List a interconnection's virtual circuits",
      description:
        'List the virtual circuit record(s) associated with a particular interconnection id.',
      successDescription: 'ok',
    })
    .input(z.object({ connection_id: z.uuid() }))
    .output(VirtualCircuitListSchema),
  getConnectionsConnectionIdPortsId: oc
    .route({
      method: 'GET',
      path: '/connections/{connection_id}/ports/{id}',
      tags: ['Interconnections'],
      summary: 'Get a interconnection port',
      description: 'Get the details of an interconnection port.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        connection_id: z.uuid(),
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(InterconnectionPortSchema),
  getConnectionsConnectionIdPortsIdEvents: oc
    .route({
      method: 'GET',
      path: '/connections/{connection_id}/ports/{id}/events',
      tags: ['Events'],
      summary: 'Retrieve interconnection port events',
      description: 'Returns a list of the interconnection port events',
      successDescription: 'ok',
    })
    .input(
      z.object({
        connection_id: z.uuid(),
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(EventSchema),
  getConnectionsConnectionIdPortsPortIdVirtualCircuits: oc
    .route({
      method: 'GET',
      path: '/connections/{connection_id}/ports/{port_id}/virtual-circuits',
      tags: ['Interconnections'],
      summary: "List a interconnection port's virtual circuits",
      description:
        'List the virtual circuit record(s) associatiated with a particular interconnection port.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        connection_id: z.uuid(),
        port_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(VirtualCircuitListSchema),
  postConnectionsConnectionIdPortsPortIdVirtualCircuits: oc
    .route({
      method: 'POST',
      path: '/connections/{connection_id}/ports/{port_id}/virtual-circuits',
      tags: ['Interconnections'],
      summary: 'Create a new Virtual Circuit',
      description:
        'Create a new Virtual Circuit on a Dedicated Port. To create a regular Virtual Circuit, specify a Virtual Network record and an NNI VLAN value. To create a VRF-based Virtual Circuit, specify the VRF ID and subnet, along with the NNI VLAN value.',
      successStatus: 201,
      successDescription: 'ok',
    })
    .input(z.object({ connection_id: z.uuid(), port_id: z.uuid() }))
    .output(VirtualCircuitSchema),
  getDevicesId: oc
    .route({
      method: 'GET',
      path: '/devices/{id}',
      tags: ['Devices'],
      summary: 'Retrieve a device',
      description:
        'Type-specific options (such as facility for baremetal devices) will be included as part of the main data structure.\n                         State value can be one of: active inactive queued or provisioning',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(DeviceSchema),
  putDevicesId: oc
    .route({
      method: 'PUT',
      path: '/devices/{id}',
      tags: ['Devices'],
      summary: 'Update the device',
      description: 'Updates the device.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        always_pxe: z.boolean().exactOptional(),
        billing_cycle: z.string().exactOptional(),
        customdata: z.any().default({}).exactOptional(),
        description: z.string().exactOptional(),
        hostname: z.string().exactOptional(),
        firmware_set_id: z.string().exactOptional(),
        ipxe_script_url: z.string().exactOptional(),
        locked: z
          .boolean()
          .meta({
            description: 'Whether the device should be locked, preventing accidental deletion.',
          })
          .exactOptional(),
        network_frozen: z
          .boolean()
          .meta({
            description: 'If true, this instance can not be converted to a different network type.',
          })
          .exactOptional(),
        spot_instance: z
          .boolean()
          .meta({
            description: 'Can be set to false to convert a spot-market instance to on-demand.',
            externalDocs: {
              url: 'https://metal.equinix.com/developers/docs/deploy/spot-market/#converting-a-spot-market-server-to-on-demand',
            },
          })
          .exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        userdata: z.string().exactOptional(),
      }),
    )
    .output(DeviceSchema),
  deleteDevicesId: oc
    .route({
      method: 'DELETE',
      path: '/devices/{id}',
      tags: ['Devices'],
      summary: 'Delete the device',
      description: 'Deletes a device and deprovisions it in our datacenter.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid(), force_delete: z.stringbool().exactOptional() })),
  postDevicesIdActions: oc
    .route({
      method: 'POST',
      path: '/devices/{id}/actions',
      tags: ['Devices'],
      summary: 'Perform an action',
      description:
        'Performs an action for the given device.  Possible actions include: power_on, power_off, reboot, reinstall, and rescue (reboot the device into rescue OS.)',
      successStatus: 202,
      successDescription: 'accepted',
    })
    .input(
      z.object({
        id: z.uuid(),
        type: DeviceActionInputTypeSchema,
        force_delete: z
          .boolean()
          .meta({ description: 'May be required to perform actions under certain conditions' })
          .exactOptional(),
        deprovision_fast: z
          .boolean()
          .meta({
            description:
              'When type is `reinstall`, enabling fast deprovisioning will bypass full disk wiping.',
          })
          .exactOptional(),
        preserve_data: z
          .boolean()
          .meta({
            description:
              'When type is `reinstall`, preserve the existing data on all disks except the operating-system disk.',
          })
          .exactOptional(),
        operating_system: z
          .string()
          .meta({
            description:
              'When type is `reinstall`, use this `operating_system` (defaults to the current `operating system`)',
            examples: ['ubuntu_22_04'],
          })
          .exactOptional(),
        ipxe_script_url: z
          .string()
          .meta({
            description:
              'When type is `reinstall`, use this `ipxe_script_url` (`operating_system` must be `custom_ipxe`, defaults to the current `ipxe_script_url`)',
          })
          .exactOptional(),
      }),
    ),
  getDevicesIdBandwidth: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/bandwidth',
      tags: ['Devices'],
      summary: 'Retrieve an instance bandwidth',
      description: 'Retrieve an instance bandwidth for a given period of time.',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid(), from: z.string(), until: z.string() })),
  getDevicesIdBgpNeighbors: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/bgp/neighbors',
      tags: ['Devices'],
      summary: 'Retrieve BGP neighbor data for this device',
      description:
        'Provides a summary of the BGP neighbor data associated to the BGP sessions for this device.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BgpSessionNeighborsSchema),
  getDevicesIdBgpSessions: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/bgp/sessions',
      tags: ['Devices'],
      summary: 'Retrieve all BGP sessions',
      description: 'Provides a listing of available BGP sessions for the device.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BgpSessionListSchema),
  postDevicesIdBgpSessions: oc
    .route({
      method: 'POST',
      path: '/devices/{id}/bgp/sessions',
      tags: ['Devices'],
      summary: 'Create a BGP session',
      description: 'Creates a BGP session.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        address_family: BGPSessionInputAddressFamilySchema.exactOptional(),
        default_route: z
          .boolean()
          .default(false)
          .meta({ description: 'Set the default route policy.' })
          .exactOptional(),
      }),
    )
    .output(BgpSessionSchema),
  getDevicesIdCustomdata: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/customdata',
      tags: ['Devices'],
      summary: 'Retrieve the custom metadata of an instance',
      description: 'Provides the custom metadata stored for this instance in json format',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() })),
  getDevicesIdDiagnosticsScreenshot: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/diagnostics/screenshot',
      tags: ['Console Log Details'],
      description: 'Capture a screenshot from the device, if supported, via the BMC.',
      successDescription: 'An image file',
    })
    .input(z.object({ id: z.uuid() })),
  getDevicesIdDiagnosticsHealthRollup: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/diagnostics/health/rollup',
      tags: ['Devices'],
      summary: "Get Device's Health Status",
      description: 'Returns the health rollup status of the device.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ id: z.uuid() }))
    .output(DeviceHealthRollupSchema),
  getDevicesIdEvents: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/events',
      tags: ['Events'],
      summary: "Retrieve device's events",
      description: 'Returns a list of events pertaining to a specific device',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(EventListSchema),
  getDevicesIdFirmwareSets: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/firmware-sets',
      tags: ['Devices'],
      summary: "Get Device's associated Firmware Set",
      description:
        'Returns the firmware set associated with the device. If a custom firmware set is associated with the device, then it is returned. Otherwise, if a default firmware set is available it is returned.',
      successDescription: 'Successful operation',
    })
    .input(z.object({ id: z.uuid() }))
    .output(FirmwareSetResponseSchema),
  getDevicesIdIps: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/ips',
      tags: ['Devices'],
      summary: 'Retrieve all ip assignments',
      description: 'Returns all ip assignments for a device.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(IPAssignmentListSchema),
  postDevicesIdIps: oc
    .route({
      method: 'POST',
      path: '/devices/{id}/ips',
      tags: ['Devices'],
      summary: 'Create an ip assignment',
      description: 'Creates an ip assignment for a device.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        address: z.string(),
        customdata: z.object({}).exactOptional(),
      }),
    )
    .output(IPAssignmentSchema),
  getDevicesIdMetadata: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/metadata',
      tags: ['Devices'],
      summary: 'Retrieve metadata',
      description: 'Retrieve device metadata',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() }))
    .output(MetadataSchema),
  getDevicesIdSshKeys: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/ssh-keys',
      tags: ['SSHKeys'],
      summary: "Retrieve a device's ssh keys",
      description: "Returns a collection of the device's ssh keys.",
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        'Search string': z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(SSHKeyListSchema),
  getDevicesIdTraffic: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/traffic',
      tags: ['Devices'],
      summary: 'Retrieve device traffic',
      description: 'Returns traffic for a specific device.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        direction: FindTrafficDirectionParameterSchema,
        interval: FindTrafficIntervalParameterSchema.exactOptional(),
        bucket: FindTrafficBucketParameterSchema.exactOptional(),
        timeframe: FindTrafficTimeframeParameterSchema.exactOptional(),
      }),
    ),
  getDevicesIdUsages: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/usages',
      tags: ['Usages'],
      summary: 'Retrieve all usages for device',
      description: 'Returns all usages for a device.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        'created[after]': z.string().exactOptional(),
        'created[before]': z.string().exactOptional(),
      }),
    )
    .output(DeviceUsageListSchema),
  getDevicesIdUserdata: oc
    .route({
      method: 'GET',
      path: '/devices/{id}/userdata',
      tags: ['Devices'],
      summary: 'Retrieve userdata',
      description: 'Retrieve device userdata',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() }))
    .output(UserdataSchema),
  getDevicesInstanceIdIpsIdCustomdata: oc
    .route({
      method: 'GET',
      path: '/devices/{instance_id}/ips/{id}/customdata',
      tags: ['Devices'],
      summary: 'Retrieve the custom metadata of an IP Assignment',
      description: 'Provides the custom metadata stored for this IP Assignment in json format',
      successDescription: 'ok',
    })
    .input(z.object({ instance_id: z.uuid(), id: z.uuid() })),
  postEmails: oc
    .route({
      method: 'POST',
      path: '/emails',
      tags: ['Emails'],
      summary: 'Create an email',
      description: 'Add a new email address to the current user.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(CreateEmailInputSchema)
    .output(EmailSchema),
  getEmailsId: oc
    .route({
      method: 'GET',
      path: '/emails/{id}',
      tags: ['Emails'],
      summary: 'Retrieve an email',
      description: 'Provides one of the user’s emails.',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() }))
    .output(EmailSchema),
  putEmailsId: oc
    .route({
      method: 'PUT',
      path: '/emails/{id}',
      tags: ['Emails'],
      summary: 'Update the email',
      description: 'Updates the email.',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid(), default: z.boolean().exactOptional() }))
    .output(EmailSchema),
  deleteEmailsId: oc
    .route({
      method: 'DELETE',
      path: '/emails/{id}',
      tags: ['Emails'],
      summary: 'Delete the email',
      description: 'Deletes the email.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['Events'],
      summary: "Retrieve current user's events",
      description: 'Returns a list of the current user’s events',
      successDescription: 'ok',
    })
    .input(
      z.object({
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(EventListSchema),
  getEventsId: oc
    .route({
      method: 'GET',
      path: '/events/{id}',
      tags: ['Events'],
      summary: 'Retrieve an event',
      description: 'Returns a single event if the user has access',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(EventSchema),
  getFacilities: oc
    .route({
      method: 'GET',
      path: '/facilities',
      tags: ['Facilities'],
      summary: 'Retrieve all facilities',
      description:
        'Provides a listing of available datacenters where you can provision Packet devices.',
      deprecated: true,
      successDescription: 'ok',
    })
    .input(
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FindFacilitiesIncludeParameterInnerSchema),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FindFacilitiesIncludeParameterInnerSchema),
          )
          .default(['address'])
          .exactOptional(),
      }),
    )
    .output(FacilityListSchema),
  getHardwareReservationsId: oc
    .route({
      method: 'GET',
      path: '/hardware-reservations/{id}',
      tags: ['HardwareReservations'],
      summary: 'Retrieve a hardware reservation',
      description: 'Returns a single hardware reservation',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(HardwareReservationSchema),
  postHardwareReservationsIdActivate: oc
    .route({
      method: 'POST',
      path: '/hardware-reservations/{id}/activate',
      tags: ['HardwareReservations'],
      summary: 'Activate a spare hardware reservation',
      description: 'Activate a spare hardware reservation',
      successStatus: 201,
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        description: z.string().exactOptional(),
      }),
    )
    .output(HardwareReservationSchema),
  postHardwareReservationsIdMove: oc
    .route({
      method: 'POST',
      path: '/hardware-reservations/{id}/move',
      tags: ['HardwareReservations'],
      summary: 'Move a hardware reservation',
      description: 'Move a hardware reservation to another project',
      successStatus: 201,
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        project_id: z.uuid().exactOptional(),
      }),
    )
    .output(HardwareReservationSchema),
  getIncidents: oc
    .route({
      method: 'GET',
      path: '/incidents',
      tags: ['Incidents'],
      summary: 'Retrieve the number of incidents',
      description: 'Retrieve the number of incidents.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    ),
  getInvitations: oc
    .route({
      method: 'GET',
      path: '/invitations',
      tags: ['Users'],
      summary: 'Retrieve current user invitations',
      description: 'Returns all invitations in current user.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(InvitationListSchema),
  getInvitationsId: oc
    .route({
      method: 'GET',
      path: '/invitations/{id}',
      tags: ['Invitations'],
      summary: 'View an invitation',
      description:
        'Returns a single invitation. (It include the `invitable` to maintain backward compatibility but will be removed soon)',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(InvitationSchema),
  putInvitationsId: oc
    .route({
      method: 'PUT',
      path: '/invitations/{id}',
      tags: ['Invitations'],
      summary: 'Accept an invitation',
      description: 'Accept an invitation.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(MembershipSchema),
  deleteInvitationsId: oc
    .route({
      method: 'DELETE',
      path: '/invitations/{id}',
      tags: ['Invitations'],
      summary: 'Decline an invitation',
      description: 'Decline an invitation.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  getInvoicesId: oc
    .route({
      method: 'GET',
      path: '/invoices/{id}',
      tags: ['Invoices'],
      summary: 'Retrieve an invoice',
      description: 'Returns the invoice identified by the provided id',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() }))
    .output(InvoiceSchema),
  getIpsId: oc
    .route({
      method: 'GET',
      path: '/ips/{id}',
      tags: ['IPAddresses'],
      summary: 'Retrieve an ip address',
      description: 'Returns a single ip address if the user has access.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(FindIPAddressById200ResponseSchema),
  deleteIpsId: oc
    .route({
      method: 'DELETE',
      path: '/ips/{id}',
      tags: ['IPAddresses'],
      summary: 'Unassign an ip address',
      description:
        'This call can be used to un-assign an IP assignment or delete\nan IP reservation.\n\nUn-assign an IP address record.\nUse the assignment UUID you\nget after attaching the IP. This will remove the relationship between an IP and the device or metal gateway and will make the IP address available to be assigned to another device, once the IP has been un-configured from the network.\n\nDelete an IP reservation.\nUse the reservation UUID you get after adding the IP to the project. This will permanently delete the IP block reservation from the project.\n',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  patchIpsId: oc
    .route({
      method: 'PATCH',
      path: '/ips/{id}',
      tags: ['IPAddresses'],
      summary: 'Update an ip address',
      description: 'Update details about an ip address',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        details: z.string().exactOptional(),
        customdata: z.object({}).exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(FindIPAddressById200ResponseSchema),
  getIpsIdAvailable: oc
    .route({
      method: 'GET',
      path: '/ips/{id}/available',
      tags: ['IPAddresses'],
      summary: 'Retrieve all available subnets of a particular reservation',
      description: 'Provides a list of IP resevations for a single project.',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid(), cidr: FindIPAvailabilitiesCidrParameterSchema }))
    .output(IPAvailabilitiesListSchema),
  getIpsIdCustomdata: oc
    .route({
      method: 'GET',
      path: '/ips/{id}/customdata',
      tags: ['IPAddresses'],
      summary: 'Retrieve the custom metadata of an IP Reservation or IP Assignment',
      description:
        'Provides the custom metadata stored for this IP Reservation or IP Assignment in json format',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() })),
  getLicensesId: oc
    .route({
      method: 'GET',
      path: '/licenses/{id}',
      tags: ['Licenses'],
      summary: 'Retrieve a license',
      description: 'Returns a license',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(LicenseSchema),
  putLicensesId: oc
    .route({
      method: 'PUT',
      path: '/licenses/{id}',
      tags: ['Licenses'],
      summary: 'Update the license',
      description: 'Updates the license.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        description: z.string().exactOptional(),
        size: z.number().exactOptional(),
      }),
    )
    .output(LicenseSchema),
  deleteLicensesId: oc
    .route({
      method: 'DELETE',
      path: '/licenses/{id}',
      tags: ['Licenses'],
      summary: 'Delete the license',
      description: 'Deletes a license.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  getLocationsMetros: oc
    .route({
      method: 'GET',
      path: '/locations/metros',
      tags: ['Metros'],
      summary: 'Retrieve all metros',
      description: 'Provides a listing of available metros',
      successDescription: 'ok',
    })
    .output(MetroListSchema),
  getLocationsMetrosId: oc
    .route({
      method: 'GET',
      path: '/locations/metros/{id}',
      tags: ['Metros'],
      summary: "Retrieve a specific Metro's details",
      description: 'Show the details for a metro, including name, code, and country.',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() }))
    .output(MetroSchema),
  getMarketSpotPrices: oc
    .route({
      method: 'GET',
      path: '/market/spot/prices',
      tags: ['SpotMarket'],
      summary: 'Get current spot market prices',
      description: 'Get Equinix Metal current spot market prices.',
      successDescription: 'ok',
    })
    .input(z.object({ facility: z.string().exactOptional(), plan: z.string().exactOptional() }))
    .output(SpotMarketPricesListSchema),
  getMarketSpotPricesHistory: oc
    .route({
      method: 'GET',
      path: '/market/spot/prices/history',
      tags: ['SpotMarket'],
      summary: 'Get spot market prices for a given period of time',
      description:
        'Get spot market prices for a given plan and facility in a fixed period of time\n\n*Note: In the `200` response, the property `datapoints` contains arrays of `[float, integer]`.*',
      successDescription: 'ok',
    })
    .input(
      z.object({
        facility: z.string(),
        plan: z.string(),
        metro: z.string().exactOptional(),
        from: z.string(),
        until: z.string(),
      }),
    )
    .output(SpotPricesHistoryReportSchema),
  getMarketSpotPricesMetros: oc
    .route({
      method: 'GET',
      path: '/market/spot/prices/metros',
      tags: ['SpotMarket'],
      summary: 'Get current spot market prices for metros',
      description: 'Get Equinix Metal current spot market prices for all metros.',
      successDescription: 'ok',
    })
    .input(z.object({ metro: z.string().exactOptional(), plan: z.string().exactOptional() }))
    .output(SpotMarketPricesPerMetroListSchema),
  getMembershipsId: oc
    .route({
      method: 'GET',
      path: '/memberships/{id}',
      tags: ['Memberships'],
      summary: 'Retrieve a membership',
      description: 'Returns a single membership.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(MembershipSchema),
  putMembershipsId: oc
    .route({
      method: 'PUT',
      path: '/memberships/{id}',
      tags: ['Memberships'],
      summary: 'Update the membership',
      description: 'Updates the membership.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        role: z.array(z.string()).exactOptional(),
      }),
    )
    .output(MembershipSchema),
  deleteMembershipsId: oc
    .route({
      method: 'DELETE',
      path: '/memberships/{id}',
      tags: ['Memberships'],
      summary: 'Delete the membership',
      description: 'Deletes the membership.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  getMetalGatewaysId: oc
    .route({
      method: 'GET',
      path: '/metal-gateways/{id}',
      tags: ['MetalGateways'],
      summary: 'Returns the metal gateway',
      description: 'Returns a specific metal gateway',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(FindMetalGatewayById200ResponseSchema),
  deleteMetalGatewaysId: oc
    .route({
      method: 'DELETE',
      path: '/metal-gateways/{id}',
      tags: ['MetalGateways'],
      summary: 'Deletes the metal gateway',
      description:
        'Deletes a metal gateway and any elastic IP assignments associated with this metal gateway.',
      successStatus: 202,
      successDescription: 'accepted',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(FindMetalGatewayById200ResponseSchema),
  getMetalGatewaysIdBgpDynamicNeighbors: oc
    .route({
      method: 'GET',
      path: '/metal-gateways/{id}/bgp-dynamic-neighbors',
      tags: ['VRFs'],
      summary: 'List BGP Dynamic Neighbors',
      description: 'Returns the list of VRF BGP Dynamic Neighbors for this Metal Gateway',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BgpDynamicNeighborListSchema),
  postMetalGatewaysIdBgpDynamicNeighbors: oc
    .route({
      method: 'POST',
      path: '/metal-gateways/{id}/bgp-dynamic-neighbors',
      tags: ['VRFs'],
      summary: 'Create a VRF BGP Dynamic Neighbor range',
      description:
        'Create a VRF BGP Dynamic Neighbor range.\n\nBGP Dynamic Neighbor records are limited to 2 per Virtual Network.\n\nNotice: VRFs are a test feature currently under active development, and only available to certain users. Please contact Customer Success for more information.\n',
      successStatus: 201,
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        bgp_neighbor_range: z
          .string()
          .meta({
            description: 'Network range of the dynamic BGP neighbor in CIDR format',
            examples: ['192.168.1.0/25'],
          }),
        bgp_neighbor_asn: z
          .int()
          .meta({ description: 'The ASN of the dynamic BGP neighbor', examples: [12345] }),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(BgpDynamicNeighborSchema),
  getMetalGatewaysIdIps: oc
    .route({
      method: 'GET',
      path: '/metal-gateways/{id}/ips',
      tags: ['MetalGateways'],
      summary: 'List Metal Gateway Elastic IPs',
      description: 'Returns the list of Elastic IPs assigned to this Metal Gateway',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(IPAssignmentListSchema),
  postMetalGatewaysIdIps: oc
    .route({
      method: 'POST',
      path: '/metal-gateways/{id}/ips',
      tags: ['MetalGateways'],
      summary: 'Create a Metal Gateway Elastic IP',
      description:
        'Create a new Elastic IP on this Metal Gateway.\n\nAssign an IPv4 range as an elastic IP to the Metal Gateway, with a specified next-hop address contained within the Metal Gateway.\n\nNotice: Elastic IPs on Metal Gateways are a test feature currently under active development, and only available to certain users. Please contact Customer Success for more information.\n',
      successStatus: 201,
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        address: z
          .string()
          .meta({
            description:
              "An IP address (or IP Address range) contained within one of the project's IP Reservations",
            examples: ['147.75.234.8/31'],
          }),
        next_hop: z
          .ipv4()
          .meta({
            description: "An IP address contained within the Metal Gateways' IP Reservation range.",
            examples: ['192.168.12.13'],
          }),
        customdata: z
          .any()
          .meta({ description: 'Optional User-defined JSON object value.' })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'Optional list of User-defined tags. Can be used by users to provide additional details or context regarding the purpose or usage of this resource.',
            examples: [['NY', 'prod', 'public']],
          })
          .exactOptional(),
      }),
    )
    .output(IPAssignmentSchema),
  getOperatingSystemVersions: oc
    .route({
      method: 'GET',
      path: '/operating-system-versions',
      tags: ['OperatingSystems'],
      summary: 'Retrieve all operating system versions',
      description: 'Provides a listing of available operating system versions.',
      successDescription: 'ok',
    })
    .output(OperatingSystemListSchema),
  getOperatingSystems: oc
    .route({
      method: 'GET',
      path: '/operating-systems',
      tags: ['OperatingSystems'],
      summary: 'Retrieve all operating systems',
      description:
        'Provides a listing of available operating systems to provision your new device with.',
      successDescription: 'ok',
    })
    .output(OperatingSystemListSchema),
  getOrganizations: oc
    .route({
      method: 'GET',
      path: '/organizations',
      tags: ['Organizations'],
      summary: 'Retrieve all organizations',
      description: 'Returns a list of organizations that are accessible to the current user.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        personal: FindOrganizationsPersonalParameterSchema.exactOptional(),
        without_projects: FindOrganizationsPersonalParameterSchema.exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(OrganizationListSchema),
  postOrganizations: oc
    .route({
      method: 'POST',
      path: '/organizations',
      tags: ['Organizations'],
      summary: 'Create an organization',
      description: 'Creates an organization.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        address: AddressSchema.exactOptional(),
        billing_address: AddressSchema.exactOptional(),
        customdata: z.object({}).exactOptional(),
        description: z.string().exactOptional(),
        enforce_2fa_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
          })
          .exactOptional(),
        logo: z
          .string()
          .meta({ description: 'The logo for the organization; must be base64-encoded image data' })
          .exactOptional(),
        name: z.string().exactOptional(),
        twitter: z.string().exactOptional(),
        website: z.string().exactOptional(),
      }),
    )
    .output(OrganizationSchema),
  getOrganizationsId: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}',
      tags: ['Organizations'],
      summary: "Retrieve an organization's details",
      description: "Returns a single organization's details, if the user is authorized to view it.",
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(OrganizationSchema),
  putOrganizationsId: oc
    .route({
      method: 'PUT',
      path: '/organizations/{id}',
      tags: ['Organizations'],
      summary: 'Update the organization',
      description: 'Updates the organization.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        address: AddressSchema.exactOptional(),
        billing_address: AddressSchema.exactOptional(),
        customdata: z.object({}).exactOptional(),
        description: z.string().exactOptional(),
        enforce_2fa_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
          })
          .exactOptional(),
        logo: z
          .string()
          .meta({ description: 'The logo for the organization; must be base64-encoded image data' })
          .exactOptional(),
        name: z.string().exactOptional(),
        twitter: z.string().exactOptional(),
        website: z.string().exactOptional(),
      }),
    )
    .output(OrganizationSchema),
  deleteOrganizationsId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{id}',
      tags: ['Organizations'],
      summary: 'Delete the organization',
      description: 'Deletes the organization.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  getOrganizationsIdCapacity: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/capacity',
      tags: ['Capacity'],
      summary: 'View available hardware plans per Facility for given organization',
      description: 'Returns a list of facilities and plans with their current capacity.',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() }))
    .output(CapacityListSchema),
  getOrganizationsIdCapacityMetros: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/capacity/metros',
      tags: ['Capacity'],
      summary: 'View available hardware plans per Metro for given organization',
      description: 'Returns a list of metros and plans with their current capacity.',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() }))
    .output(CapacityListSchema),
  getOrganizationsIdCustomdata: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/customdata',
      tags: ['Organizations'],
      summary: 'Retrieve the custom metadata of an organization',
      description: 'Provides the custom metadata stored for this organization in json format',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() })),
  getOrganizationsIdDevices: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/devices',
      tags: ['Devices'],
      summary: 'Retrieve all devices of an organization',
      description: 'Provides a collection of devices for a given organization.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        search: z.string().exactOptional(),
        categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
          )
          .exactOptional(),
        facility: z.string().exactOptional(),
        hostname: z.string().exactOptional(),
        reserved: z.stringbool().exactOptional(),
        tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        has_termination_time: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(DeviceListSchema),
  getOrganizationsIdEvents: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/events',
      tags: ['Events'],
      summary: "Retrieve organization's events",
      description: 'Returns a list of events for a single organization',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(EventListSchema),
  getOrganizationsIdFacilities: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/facilities',
      tags: ['Facilities'],
      summary: 'Retrieve all facilities visible by the organization',
      description: 'Returns a listing of available datacenters for the given organization',
      deprecated: true,
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(FacilityListSchema),
  getOrganizationsIdFirmwareSets: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/firmware-sets',
      tags: ['Firmware Sets'],
      summary: "Get Organization's Firmware Sets",
      description: 'Returns all firmware sets associated with the organization.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        id: z.uuid(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(FirmwareSetListResponseSchema),
  getOrganizationsIdInvitations: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/invitations',
      tags: ['Organizations'],
      summary: 'Retrieve organization invitations',
      description: 'Returns all invitations in an organization.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(InvitationListSchema),
  postOrganizationsIdInvitations: oc
    .route({
      method: 'POST',
      path: '/organizations/{id}/invitations',
      tags: ['Organizations'],
      summary: 'Create an invitation for an organization',
      description:
        'In order to add a user to an organization, they must first be invited.\nTo invite to several projects the parameter `projects_ids:[a,b,c]` can be used',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        invitee: z.email(),
        message: z.string().exactOptional(),
        organization_id: z.uuid().exactOptional(),
        projects_ids: z.array(z.uuid()).exactOptional(),
        roles: z.array(InvitationRolesInnerSchema).exactOptional(),
      }),
    )
    .output(InvitationSchema),
  getOrganizationsIdInvoices: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/invoices',
      tags: ['Invoices'],
      summary: 'Retrieve all invoices for an organization',
      description: 'Returns all invoices for an organization',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(InvoiceListSchema),
  getOrganizationsIdOperatingSystems: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/operating-systems',
      tags: ['Organizations'],
      summary: 'Retrieve all operating systems visible by the organization',
      description: 'Returns a listing of available operating systems for the given organization',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(OperatingSystemListSchema),
  getOrganizationsIdPaymentMethods: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/payment-methods',
      tags: ['Organizations'],
      summary: 'Retrieve all payment methods of an organization',
      description: 'Returns all payment methods of an organization.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(PaymentMethodListSchema),
  postOrganizationsIdPaymentMethods: oc
    .route({
      method: 'POST',
      path: '/organizations/{id}/payment-methods',
      tags: ['Organizations'],
      summary: 'Create a payment method for the given organization',
      description: 'Creates a payment method.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        default: z.boolean().exactOptional(),
        name: z.string(),
        nonce: z.string(),
      }),
    )
    .output(PaymentMethodSchema),
  getOrganizationsIdPlans: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/plans',
      tags: ['Organizations'],
      summary: 'Retrieve all plans visible by the organization',
      description: 'Returns a listing of available plans for the given organization',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PlanListSchema),
  getOrganizationsIdProjects: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/projects',
      tags: ['Organizations'],
      summary: 'Retrieve all projects of an organization',
      description: 'Returns a collection of projects that belong to the organization.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(ProjectListSchema),
  postOrganizationsIdProjects: oc
    .route({
      method: 'POST',
      path: '/organizations/{id}/projects',
      tags: ['Organizations'],
      summary: 'Create a project for the organization',
      description: 'Creates a new project for the organization',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        customdata: z.object({}).exactOptional(),
        name: z
          .string()
          .min(1)
          .max(80)
          .meta({
            description:
              'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
          }),
        payment_method_id: z.uuid().exactOptional(),
        type: ProjectCreateFromRootInputTypeSchema.exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ProjectSchema),
  getOrganizationsIdTransfers: oc
    .route({
      method: 'GET',
      path: '/organizations/{id}/transfers',
      tags: ['Organizations'],
      summary: 'Retrieve all project transfer requests from or to an organization',
      description:
        'Provides a collection of project transfer requests from or to the organization.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(TransferRequestListSchema),
  getOrganizationsOrganizationIdConnections: oc
    .route({
      method: 'GET',
      path: '/organizations/{organization_id}/connections',
      tags: ['Interconnections'],
      summary: 'List organization connections',
      description: 'List the connections belonging to the organization',
      successDescription: 'ok',
    })
    .input(
      z.object({
        organization_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(InterconnectionListSchema),
  postOrganizationsOrganizationIdConnections: oc
    .route({
      method: 'POST',
      path: '/organizations/{organization_id}/connections',
      tags: ['Interconnections'],
      summary: 'Request a new interconnection for the organization',
      description:
        'Creates a new interconnection request. A Project ID must be specified in the request body for connections on shared ports.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        organization_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(InterconnectionSchema),
  getPaymentMethodsId: oc
    .route({
      method: 'GET',
      path: '/payment-methods/{id}',
      tags: ['PaymentMethods'],
      summary: 'Retrieve a payment method',
      description: 'Returns a payment method',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PaymentMethodSchema),
  putPaymentMethodsId: oc
    .route({
      method: 'PUT',
      path: '/payment-methods/{id}',
      tags: ['PaymentMethods'],
      summary: 'Update the payment method',
      description: 'Updates the payment method.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        billing_address: z.object({}).exactOptional(),
        cardholder_name: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        expiration_month: z.string().exactOptional(),
        expiration_year: z.int().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(PaymentMethodSchema),
  deletePaymentMethodsId: oc
    .route({
      method: 'DELETE',
      path: '/payment-methods/{id}',
      tags: ['PaymentMethods'],
      summary: 'Delete the payment method',
      description: 'Deletes the payment method.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  getPlans: oc
    .route({
      method: 'GET',
      path: '/plans',
      tags: ['Plans'],
      summary: 'Retrieve all plans',
      description: 'Provides a listing of available plans to provision your device on.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
          )
          .exactOptional(),
        type: FindPlansTypeParameterSchema.exactOptional(),
        slug: z
          .string()
          .meta({ examples: ['c3.small.x86'] })
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PlanListSchema),
  getPortsId: oc
    .route({
      method: 'GET',
      path: '/ports/{id}',
      tags: ['Ports'],
      summary: 'Retrieve a port',
      description: 'Returns a port',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PortSchema),
  postPortsIdAssign: oc
    .route({
      method: 'POST',
      path: '/ports/{id}/assign',
      tags: ['Ports'],
      summary: 'Assign a port to virtual network',
      description: 'Assign a hardware port to a virtual network.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        vnid: z
          .string()
          .meta({
            description:
              'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
            examples: ['1001'],
          })
          .exactOptional(),
      }),
    )
    .output(PortSchema),
  postPortsIdBond: oc
    .route({
      method: 'POST',
      path: '/ports/{id}/bond',
      tags: ['Ports'],
      summary: 'Enabling bonding',
      description: 'Enabling bonding for one or all ports',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        bulk_enable: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PortSchema),
  postPortsIdConvertLayer2: oc
    .route({
      method: 'POST',
      path: '/ports/{id}/convert/layer-2',
      tags: ['Ports'],
      summary: 'Convert to Layer 2',
      description: 'Converts a bond port to Layer 2. IP assignments of the port will be removed.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        vnid: z
          .string()
          .meta({
            description:
              'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
            examples: ['1001'],
          })
          .exactOptional(),
      }),
    )
    .output(PortSchema),
  postPortsIdConvertLayer3: oc
    .route({
      method: 'POST',
      path: '/ports/{id}/convert/layer-3',
      tags: ['Ports'],
      summary: 'Convert to Layer 3',
      description: 'Converts a bond port to Layer 3. VLANs must first be unassigned.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        request_ips: z.array(PortConvertLayer3InputRequestIpsInnerSchema).exactOptional(),
      }),
    )
    .output(PortSchema),
  postPortsIdDisbond: oc
    .route({
      method: 'POST',
      path: '/ports/{id}/disbond',
      tags: ['Ports'],
      summary: 'Disabling bonding',
      description: 'Disabling bonding for one or all ports',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        bulk_disable: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PortSchema),
  postPortsIdNativeVlan: oc
    .route({
      method: 'POST',
      path: '/ports/{id}/native-vlan',
      tags: ['Ports'],
      summary: 'Assign a native VLAN',
      description:
        'Sets a virtual network on this port as a "native VLAN". The VLAN must have already been assigned using the using the "Assign a port to a virtual network" operation.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        vnid: z.string(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PortSchema),
  deletePortsIdNativeVlan: oc
    .route({
      method: 'DELETE',
      path: '/ports/{id}/native-vlan',
      tags: ['Ports'],
      summary: 'Remove native VLAN',
      description: 'Removes the native VLAN from this port',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PortSchema),
  postPortsIdUnassign: oc
    .route({
      method: 'POST',
      path: '/ports/{id}/unassign',
      tags: ['Ports'],
      summary: 'Unassign a port',
      description: 'Unassign a port for a hardware.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        vnid: z
          .string()
          .meta({
            description:
              'Virtual Network ID. May be the UUID of the Virtual Network record, or the VLAN value itself.\n',
            examples: ['1001'],
          })
          .exactOptional(),
      }),
    )
    .output(PortSchema),
  getPortsIdVlanAssignments: oc
    .route({
      method: 'GET',
      path: '/ports/{id}/vlan-assignments',
      tags: ['Ports'],
      summary: 'List Current VLAN assignments for a port',
      description:
        "Show the port's current VLAN assignments, including if this VLAN is set as native, and the current state of the assignment (ex. 'assigned' or 'unassigning')",
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['port', 'virtual_network'])
          .exactOptional(),
      }),
    )
    .output(PortVlanAssignmentListSchema),
  getPortsIdVlanAssignmentsAssignmentId: oc
    .route({
      method: 'GET',
      path: '/ports/{id}/vlan-assignments/{assignment_id}',
      tags: ['Ports'],
      summary: "Show a particular Port VLAN assignment's details",
      description:
        'Show the details of a specific Port-VLAN assignment, including the current state and if the VLAN is set as native.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        assignment_id: z.uuid(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default(['port', 'virtual_network'])
          .exactOptional(),
      }),
    )
    .output(PortVlanAssignmentSchema),
  getPortsIdVlanAssignmentsBatches: oc
    .route({
      method: 'GET',
      path: '/ports/{id}/vlan-assignments/batches',
      tags: ['Ports'],
      summary: 'List the VLAN Assignment Batches for a port',
      description:
        "Show all the VLAN assignment batches that have been created for managing this port's VLAN assignments",
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() }))
    .output(PortVlanAssignmentBatchListSchema),
  postPortsIdVlanAssignmentsBatches: oc
    .route({
      method: 'POST',
      path: '/ports/{id}/vlan-assignments/batches',
      tags: ['Ports'],
      summary: 'Create a new Port-VLAN Assignment management batch',
      description:
        'Create a new asynchronous batch request which handles adding and/or removing the VLANs to which the port is assigned.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        vlan_assignments: z
          .array(PortVlanAssignmentBatchCreateInputVlanAssignmentsInnerSchema)
          .exactOptional(),
      }),
    )
    .output(PortVlanAssignmentBatchSchema),
  getPortsIdVlanAssignmentsBatchesBatchId: oc
    .route({
      method: 'GET',
      path: '/ports/{id}/vlan-assignments/batches/{batch_id}',
      tags: ['Ports'],
      summary: "Retrieve a VLAN Assignment Batch's details",
      description:
        'Returns the details of an existing Port-VLAN Assignment batch, including the list of VLANs to assign or unassign, and the current state of the batch.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        batch_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PortVlanAssignmentBatchSchema),
  getProjects: oc
    .route({
      method: 'GET',
      path: '/projects',
      tags: ['Projects'],
      summary: 'Retrieve all projects',
      description: 'Returns a collection of projects that the current user is a member of.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(ProjectListSchema),
  postProjects: oc
    .route({
      method: 'POST',
      path: '/projects',
      tags: ['Projects'],
      summary: 'Create a project',
      description:
        "Creates a new project for the user default organization. If the user don't have an organization, a new one will be created.",
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        customdata: z.object({}).exactOptional(),
        name: z
          .string()
          .min(1)
          .max(80)
          .meta({
            description:
              'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
          }),
        organization_id: z.uuid().exactOptional(),
        payment_method_id: z.uuid().exactOptional(),
        type: ProjectCreateFromRootInputTypeSchema.exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ProjectSchema),
  getProjectsId: oc
    .route({
      method: 'GET',
      path: '/projects/{id}',
      tags: ['Projects'],
      summary: 'Retrieve a project',
      description: 'Returns a single project if the user has access',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(ProjectSchema),
  putProjectsId: oc
    .route({
      method: 'PUT',
      path: '/projects/{id}',
      tags: ['Projects'],
      summary: 'Update the project',
      description: 'Updates the project.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        backend_transfer_enabled: z.boolean().exactOptional(),
        customdata: z.object({}).exactOptional(),
        name: z
          .string()
          .min(1)
          .max(80)
          .meta({
            description:
              'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
          })
          .exactOptional(),
        payment_method_id: z.uuid().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ProjectSchema),
  deleteProjectsId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{id}',
      tags: ['Projects'],
      summary: 'Delete the project',
      description: 'Deletes the project.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  getProjectsIdApiKeys: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/api-keys',
      tags: ['Authentication'],
      summary: 'Retrieve all API keys for the project.',
      description: 'Returns all API keys for a specific project.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AuthTokenListSchema),
  postProjectsIdApiKeys: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/api-keys',
      tags: ['Authentication'],
      summary: 'Create an API key for a project.',
      description: 'Creates an API key for a project.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        description: z.string().exactOptional(),
        read_only: z.boolean().exactOptional(),
      }),
    )
    .output(AuthTokenSchema),
  getProjectsIdBatches: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/batches',
      tags: ['Batches'],
      summary: 'Retrieve all batches by project',
      description: 'Returns all batches for the given project',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BatchesListSchema),
  getProjectsIdBgpConfig: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/bgp-config',
      tags: ['BGP'],
      summary: 'Retrieve a bgp config',
      description: 'Returns a bgp config',
      successDescription:
        'ok\n\nWhen BGP configuration is not enabled empty structure is returned.\nWhen BGP configuration is disabled after being enabled BGP configuration data is returned with status disabled.\n',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(BgpConfigSchema),
  postProjectsIdBgpConfigs: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/bgp-configs',
      tags: ['BGP'],
      summary: 'Requesting bgp config',
      description: 'Requests to enable bgp configuration for a project.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        asn: z
          .int()
          .min(0)
          .max(4294967295)
          .meta({
            description: 'Autonomous System Number for local BGP deployment.',
            examples: [65000],
          }),
        deployment_type: BgpConfigRequestInputDeploymentTypeSchema,
        md5: z
          .string()
          .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/)
          .meta({
            description:
              'The plaintext password to share between BGP neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
          })
          .exactOptional(),
        use_case: z
          .string()
          .meta({
            description: 'A use case explanation (necessary for global BGP request review).',
          })
          .exactOptional(),
      }),
    ),
  getProjectsIdBgpSessions: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/bgp/sessions',
      tags: ['BGP'],
      summary: 'Retrieve all BGP sessions for project',
      description: 'Provides a listing of available BGP sessions for the project.',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() }))
    .output(BgpSessionListSchema),
  getProjectsIdCustomdata: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/customdata',
      tags: ['Projects'],
      summary: 'Retrieve the custom metadata of a project',
      description: 'Provides the custom metadata stored for this project in json format',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() })),
  getProjectsIdDevices: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/devices',
      tags: ['Devices'],
      summary: 'Retrieve all devices of a project',
      description: 'Provides a collection of devices for a given project.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        search: z.string().exactOptional(),
        categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
          )
          .exactOptional(),
        facility: z.string().exactOptional(),
        metro: z.string().exactOptional(),
        hostname: z.string().exactOptional(),
        reserved: z.stringbool().exactOptional(),
        tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        has_termination_time: z.stringbool().exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(DeviceListSchema),
  postProjectsIdDevices: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/devices',
      tags: ['Devices'],
      summary: 'Create a device',
      description:
        'Creates a new device and provisions it in the specified location.\n\nDevice type-specific options are accepted.  For example, `baremetal` devices accept `operating_system`, `hostname`, and `plan`. These parameters may not be accepted for other device types. The default device type is `baremetal`.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(DeviceSchema),
  postProjectsIdDevicesBatch: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/devices/batch',
      tags: ['Batches'],
      summary: 'Create a devices batch',
      description: 'Creates new devices in batch and provisions them in our datacenter.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        batches: z.array(InstancesBatchCreateInputBatchesInnerSchema).exactOptional(),
      }),
    )
    .output(BatchesListSchema),
  getProjectsIdEvents: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/events',
      tags: ['Events'],
      summary: "Retrieve project's events",
      description: 'Returns a list of events for a single project',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(EventListSchema),
  getProjectsIdFacilities: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/facilities',
      tags: ['Facilities'],
      summary: 'Retrieve all facilities visible by the project',
      description: 'Returns a listing of available datacenters for the given project',
      deprecated: true,
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(FacilityListSchema),
  getProjectsIdFirmwareSets: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/firmware-sets',
      tags: ['Firmware Sets'],
      summary: "Get Project's Firmware Sets",
      description: 'Returns all firmware sets associated with the project or organization.',
      successDescription: 'Successful operation',
    })
    .input(
      z.object({
        id: z.uuid(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(FirmwareSetListResponseSchema),
  getProjectsIdGlobalBgpRanges: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/global-bgp-ranges',
      tags: ['BGP'],
      summary: 'Retrieve all global bgp ranges',
      description: 'Returns all global bgp ranges for a project',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() }))
    .output(GlobalBgpRangeListSchema),
  getProjectsIdHardwareReservations: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/hardware-reservations',
      tags: ['HardwareReservations'],
      summary: 'Retrieve all hardware reservations for a given project',
      description: 'Provides a collection of hardware reservations for a given project.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        query: z.string().exactOptional(),
        state: FindProjectHardwareReservationsStateParameterSchema.exactOptional(),
        provisionable: FindProjectHardwareReservationsProvisionableParameterSchema.exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(HardwareReservationListSchema),
  getProjectsIdIps: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/ips',
      tags: ['IPAddresses'],
      summary: 'Retrieve all ip reservations',
      description: 'Provides a paginated list of IP reservations for a single project.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FindIPReservationsTypesParameterInnerSchema),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(250)
          .exactOptional(),
      }),
    )
    .output(IPReservationListSchema),
  postProjectsIdIps: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/ips',
      tags: ['IPAddresses'],
      summary: 'Requesting IP reservations',
      description:
        'Request more IP space for a project in order to have additional IP addresses to assign to devices.  If the request is within the max quota, an IP reservation will be created. If the project will exceed its IP quota, a request will be submitted for review, and will return an IP Reservation with a `state` of `pending`. You can automatically have the request fail with HTTP status 422 instead of triggering the review process by providing the `fail_on_approval_required` parameter set to `true` in the request.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(RequestIPReservation201ResponseSchema),
  getProjectsIdLicenses: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/licenses',
      tags: ['Licenses'],
      summary: 'Retrieve all licenses',
      description: 'Provides a collection of licenses for a given project.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(LicenseListSchema),
  postProjectsIdLicenses: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/licenses',
      tags: ['Licenses'],
      summary: 'Create a License',
      description: 'Creates a new license for the given project',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        description: z.string().exactOptional(),
        licensee_product_id: z.string().exactOptional(),
        size: z.number().exactOptional(),
      }),
    )
    .output(LicenseSchema),
  getProjectsIdPlans: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/plans',
      tags: ['Plans'],
      summary: 'Retrieve all plans visible by the project',
      description: 'Returns a listing of available plans for the given project',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PlanListSchema),
  getProjectsIdSpotMarketRequests: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/spot-market-requests',
      tags: ['SpotMarket'],
      summary: 'List spot market requests',
      description: 'View all spot market requests for a given project.',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() }))
    .output(SpotMarketRequestListSchema),
  postProjectsIdSpotMarketRequests: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/spot-market-requests',
      tags: ['SpotMarket'],
      summary: 'Create a spot market request',
      description:
        'Creates a new spot market request.\n\nType-specific options (such as operating_system for baremetal devices) should be included in the main data structure alongside hostname and plan.\n\nThe features attribute allows you to optionally specify what features your server should have. For example, if you require a server with a TPM chip, you may specify `{ "features": { "tpm": "required" } }` (or `{ "features": ["tpm"] }` in shorthand).\n\nThe request will fail if there are no available servers matching your criteria. Alternatively, if you do not require a certain feature, but would prefer to be assigned a server with that feature if there are any available, you may specify that feature with a preferred value (see the example request below).\n\nThe request will not fail if we have no servers with that feature in our inventory.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        devices_max: z.int().exactOptional(),
        devices_min: z.int().exactOptional(),
        end_at: z.iso.datetime({ offset: true }).exactOptional(),
        facilities: z.array(z.uuid()).meta({ deprecated: true }).exactOptional(),
        instance_parameters: SpotMarketRequestCreateInputInstanceParametersSchema.exactOptional(),
        max_bid_price: z.float32().exactOptional(),
        metro: z
          .string()
          .meta({ description: 'The metro ID or code the spot market request will be created in.' })
          .exactOptional(),
      }),
    )
    .output(SpotMarketRequestSchema),
  getProjectsIdSshKeys: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/ssh-keys',
      tags: ['SSHKeys'],
      summary: "Retrieve a project's ssh keys",
      description: "Returns a collection of the project's ssh keys.",
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        query: z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(SSHKeyListSchema),
  postProjectsIdSshKeys: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/ssh-keys',
      tags: ['SSHKeys'],
      summary: 'Create a ssh key for the given project',
      description: 'Creates a ssh key.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        instances_ids: z
          .array(z.uuid())
          .meta({
            description:
              'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
          })
          .exactOptional(),
        key: z.string().exactOptional(),
        label: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SSHKeySchema),
  postProjectsIdTransfers: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/transfers',
      tags: ['Projects'],
      summary: 'Create a transfer request',
      description: 'Organization owners can transfer their projects to other organizations.',
      deprecated: true,
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        target_organization_id: z.uuid().exactOptional(),
      }),
    )
    .output(TransferRequestSchema),
  getProjectsIdUsages: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/usages',
      tags: ['Usages'],
      summary: 'Retrieve all usages for project',
      description: 'Returns all usages for a project.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        'created[after]': z.string().exactOptional(),
        'created[before]': z.string().exactOptional(),
      }),
    )
    .output(ProjectUsageListSchema),
  getProjectsIdVirtualNetworks: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/virtual-networks',
      tags: ['VLANs'],
      summary: 'Retrieve all virtual networks',
      description: 'Provides a list of virtual networks for a single project.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        facility: z.string().exactOptional(),
        metro: z.string().exactOptional(),
      }),
    )
    .output(VirtualNetworkListSchema),
  postProjectsIdVirtualNetworks: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/virtual-networks',
      tags: ['VLANs'],
      summary: 'Create a virtual network',
      description: 'Creates an virtual network.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        description: z.string().exactOptional(),
        facility: z
          .string()
          .meta({
            description:
              'The UUID (or facility code) for the Facility in which to create this Virtual network.',
            deprecated: true,
          })
          .exactOptional(),
        metro: z
          .string()
          .meta({
            description:
              'The UUID (or metro code) for the Metro in which to create this Virtual Network.',
          })
          .exactOptional(),
        vxlan: z
          .int()
          .meta({
            description:
              'VLAN ID between 2-3999. Must be unique for the project within the Metro in which this Virtual Network is being created. If no value is specified, the next-available VLAN ID in the range 1000-1999 will be automatically selected.',
            examples: [1099],
          })
          .exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VirtualNetworkSchema),
  getProjectsIdVrfs: oc
    .route({
      method: 'GET',
      path: '/projects/{id}/vrfs',
      tags: ['VRFs'],
      summary: 'Retrieve all VRFs in the project',
      description: 'Returns the list of VRFs for a single project.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        metro: z.string().exactOptional(),
      }),
    )
    .output(VrfListSchema),
  postProjectsIdVrfs: oc
    .route({
      method: 'POST',
      path: '/projects/{id}/vrfs',
      tags: ['VRFs'],
      summary: 'Create a new VRF in the specified project',
      description: 'Creates a new VRF in the specified project',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        bgp_dynamic_neighbors_enabled: z
          .boolean()
          .meta({ description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF' })
          .exactOptional(),
        bgp_dynamic_neighbors_export_route_map: z
          .boolean()
          .meta({ description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors' })
          .exactOptional(),
        bgp_dynamic_neighbors_bfd_enabled: z
          .boolean()
          .meta({ description: 'Toggle BFD on dynamic bgp neighbors sessions' })
          .exactOptional(),
        description: z.string().exactOptional(),
        ip_ranges: z
          .array(z.string())
          .meta({
            description:
              'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits.',
          })
          .exactOptional(),
        local_asn: z.int32().exactOptional(),
        metro: z
          .string()
          .meta({
            description: 'The UUID (or metro code) for the Metro in which to create this VRF.',
          }),
        name: z.string(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VrfSchema),
  getProjectsProjectIdConnections: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/connections',
      tags: ['Interconnections'],
      summary: 'List project connections',
      description: 'List the connections belonging to the project',
      successDescription: 'ok',
    })
    .input(
      z.object({
        project_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(InterconnectionListSchema),
  postProjectsProjectIdConnections: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/connections',
      tags: ['Interconnections'],
      summary: "Request a new interconnection for the project's organization",
      description: 'Creates a new interconnection request',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        project_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(InterconnectionSchema),
  getProjectsProjectIdInvitations: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/invitations',
      tags: ['Projects'],
      summary: 'Retrieve project invitations',
      description: 'Returns all invitations in a project.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        project_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(InvitationListSchema),
  postProjectsProjectIdInvitations: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/invitations',
      tags: ['Projects'],
      summary: 'Create an invitation for a project',
      description: 'In order to add a user to a project, they must first be invited.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        project_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        invitee: z.email(),
        message: z.string().exactOptional(),
        organization_id: z.uuid().exactOptional(),
        projects_ids: z.array(z.uuid()).exactOptional(),
        roles: z.array(InvitationRolesInnerSchema).exactOptional(),
      }),
    )
    .output(InvitationSchema),
  getProjectsProjectIdIpsIdCustomdata: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/ips/{id}/customdata',
      tags: ['Projects'],
      summary: 'Retrieve the custom metadata of an IP Reservation',
      description: 'Provides the custom metadata stored for this IP Reservation in json format',
      successDescription: 'ok',
    })
    .input(z.object({ project_id: z.uuid(), id: z.uuid() })),
  getProjectsProjectIdMemberships: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/memberships',
      tags: ['Projects'],
      summary: 'Retrieve project memberships',
      description: 'Returns all memberships in a project.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        project_id: z.uuid(),
        search: z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(MembershipListSchema),
  getProjectsProjectIdMetalGateways: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/metal-gateways',
      tags: ['MetalGateways'],
      summary: 'Returns all metal gateways for a project',
      description: 'Return all metal gateways for a project',
      successDescription: 'ok',
    })
    .input(
      z.object({
        project_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(MetalGatewayListSchema),
  postProjectsProjectIdMetalGateways: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/metal-gateways',
      tags: ['MetalGateways'],
      summary: 'Create a metal gateway',
      description: 'Create a metal gateway in a project',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        project_id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(FindMetalGatewayById200ResponseSchema),
  getProjectsProjectIdSelfServiceReservations: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/self-service/reservations',
      tags: ['SelfServiceReservations'],
      summary: 'Retrieve all reservations',
      description: 'Returns all reservations.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        project_id: z.uuid(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
        categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
          )
          .exactOptional(),
      }),
    )
    .output(SelfServiceReservationListSchema),
  postProjectsProjectIdSelfServiceReservations: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/self-service/reservations',
      tags: ['SelfServiceReservations'],
      summary: 'Create a reservation',
      description: 'Creates a reservation.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        project_id: z.uuid(),
        item: z.array(SelfServiceReservationItemRequestSchema).exactOptional(),
        notes: z.string().exactOptional(),
        period: CreateSelfServiceReservationRequestPeriodSchema.exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(SelfServiceReservationResponseSchema),
  getProjectsProjectIdSelfServiceReservationsId: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/self-service/reservations/{id}',
      tags: ['SelfServiceReservations'],
      summary: 'Retrieve a reservation',
      description: 'Returns a reservation',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid(), project_id: z.uuid() }))
    .output(SelfServiceReservationResponseSchema),
  postResetPassword: oc
    .route({
      method: 'POST',
      path: '/reset-password',
      tags: ['PasswordResetTokens'],
      summary: 'Create a password reset token',
      description: 'Creates a password reset token',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(z.object({ email: z.string() })),
  deleteResetPassword: oc
    .route({
      method: 'DELETE',
      path: '/reset-password',
      tags: ['PasswordResetTokens'],
      summary: 'Reset current user password',
      description: 'Resets current user password.',
      successStatus: 201,
      successDescription: 'ok',
    })
    .output(NewPasswordSchema),
  getRoutesId: oc
    .route({
      method: 'GET',
      path: '/routes/{id}',
      tags: ['VRFs'],
      summary: 'Retrieve a VRF Route',
      description: 'Returns a single VRF Route resource',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(VrfRouteSchema),
  putRoutesId: oc
    .route({
      method: 'PUT',
      path: '/routes/{id}',
      tags: ['VRFs'],
      summary: 'Update a VRF Route',
      description:
        'Requests a VRF Route be redeployed across the network. Updating the prefix or next-hop address on a route is not currently supported.',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        prefix: z
          .string()
          .meta({
            description:
              'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
            examples: ['0.0.0.0/0'],
          })
          .exactOptional(),
        next_hop: z
          .ipv4()
          .meta({
            description: 'The IPv4 address within the VRF of the host that will handle this route',
            examples: ['192.168.1.254'],
          })
          .exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VrfRouteSchema),
  deleteRoutesId: oc
    .route({
      method: 'DELETE',
      path: '/routes/{id}',
      tags: ['VRFs'],
      summary: 'Delete a VRF Route',
      description:
        "Trigger the deletion of a VRF Route resource. The status of the route will update to 'deleting', and the route resource will remain accessible while background operations remove the route from the network. Once the route has been removed from the network, the resource will be fully deleted.",
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(VrfRouteSchema),
  getRoutesIdEvents: oc
    .route({
      method: 'GET',
      path: '/routes/{id}/events',
      tags: ['Events'],
      summary: 'Retrieve VRF route events',
      description: 'Returns a list of the VRF route events',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(EventSchema),
  getSpotMarketRequestsId: oc
    .route({
      method: 'GET',
      path: '/spot-market-requests/{id}',
      tags: ['SpotMarket'],
      summary: 'Retrieve a spot market request',
      description: 'Returns a single spot market request',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(SpotMarketRequestSchema),
  deleteSpotMarketRequestsId: oc
    .route({
      method: 'DELETE',
      path: '/spot-market-requests/{id}',
      tags: ['SpotMarket'],
      summary: 'Delete the spot market request',
      description: 'Deletes the spot market request.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid(), force_termination: z.stringbool().exactOptional() })),
  getSshKeys: oc
    .route({
      method: 'GET',
      path: '/ssh-keys',
      tags: ['SSHKeys'],
      summary: 'Retrieve all ssh keys',
      description: 'Returns a collection of the user’s ssh keys.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        search: z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(SSHKeyListSchema),
  postSshKeys: oc
    .route({
      method: 'POST',
      path: '/ssh-keys',
      tags: ['SSHKeys'],
      summary: 'Create a ssh key for the current user',
      description: 'Creates a ssh key.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        instances_ids: z
          .array(z.uuid())
          .meta({
            description:
              'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
          })
          .exactOptional(),
        key: z.string().exactOptional(),
        label: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SSHKeySchema),
  getSshKeysId: oc
    .route({
      method: 'GET',
      path: '/ssh-keys/{id}',
      tags: ['SSHKeys'],
      summary: 'Retrieve a ssh key',
      description: 'Returns a single ssh key if the user has access',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(SSHKeySchema),
  putSshKeysId: oc
    .route({
      method: 'PUT',
      path: '/ssh-keys/{id}',
      tags: ['SSHKeys'],
      summary: 'Update the ssh key',
      description: 'Updates the ssh key.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        key: z.string().exactOptional(),
        label: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SSHKeySchema),
  deleteSshKeysId: oc
    .route({
      method: 'DELETE',
      path: '/ssh-keys/{id}',
      tags: ['SSHKeys'],
      summary: 'Delete the ssh key',
      description: 'Deletes the ssh key.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  postSupportRequests: oc
    .route({
      method: 'POST',
      path: '/support-requests',
      tags: ['SupportRequest'],
      summary: 'Create a support ticket',
      description: 'Support Ticket.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(SupportRequestInputSchema),
  getTransfersId: oc
    .route({
      method: 'GET',
      path: '/transfers/{id}',
      tags: ['TransferRequests'],
      summary: 'View a transfer request',
      description: 'Returns a single transfer request.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(TransferRequestSchema),
  putTransfersId: oc
    .route({
      method: 'PUT',
      path: '/transfers/{id}',
      tags: ['TransferRequests'],
      summary: 'Accept a transfer request',
      description: 'Accept a transfer request.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  deleteTransfersId: oc
    .route({
      method: 'DELETE',
      path: '/transfers/{id}',
      tags: ['TransferRequests'],
      summary: 'Decline a transfer request',
      description: 'Decline a transfer request.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['Users'],
      summary: 'Retrieve the current user',
      description: 'Returns the user object for the currently logged-in user.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(UserSchema),
  putUser: oc
    .route({
      method: 'PUT',
      path: '/user',
      tags: ['Users'],
      summary: 'Update the current user',
      description: 'Updates the currently logged-in user.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        customdata: z.object({}).exactOptional(),
        first_name: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
        password: z.string().exactOptional(),
        phone_number: z.string().exactOptional(),
        timezone: z.string().exactOptional(),
      }),
    )
    .output(UserSchema),
  getUserApiKeys: oc
    .route({
      method: 'GET',
      path: '/user/api-keys',
      tags: ['Authentication'],
      summary: 'Retrieve all user API keys',
      description: 'Returns all API keys for the current user.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        search: z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(AuthTokenListSchema),
  postUserApiKeys: oc
    .route({
      method: 'POST',
      path: '/user/api-keys',
      tags: ['Authentication'],
      summary: 'Create an API key',
      description: 'Creates a API key for the current user.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        description: z.string().exactOptional(),
        read_only: z.boolean().exactOptional(),
      }),
    )
    .output(AuthTokenSchema),
  deleteUserApiKeysId: oc
    .route({
      method: 'DELETE',
      path: '/user/api-keys/{id}',
      tags: ['Authentication'],
      summary: 'Delete the API key',
      description: 'Deletes the current user API key.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  postUserOtpApp: oc.route({
    method: 'POST',
    path: '/user/otp/app',
    tags: ['TwoFactorAuth'],
    summary: 'Enable two factor auth using app',
    description: 'Enables two factor authentication using authenticator app.',
    successDescription: 'ok',
  }),
  deleteUserOtpApp: oc.route({
    method: 'DELETE',
    path: '/user/otp/app',
    tags: ['TwoFactorAuth'],
    summary: 'Disable two factor authentication',
    description: 'Disables two factor authentication.',
    successStatus: 204,
    successDescription: 'no content',
  }),
  getUserOtpRecoveryCodes: oc
    .route({
      method: 'GET',
      path: '/user/otp/recovery-codes',
      tags: ['OTPs'],
      summary: 'Retrieve my recovery codes',
      description: 'Returns my recovery codes.',
      successDescription: 'ok',
    })
    .output(RecoveryCodeListSchema),
  postUserOtpRecoveryCodes: oc
    .route({
      method: 'POST',
      path: '/user/otp/recovery-codes',
      tags: ['OTPs'],
      summary: 'Generate new recovery codes',
      description: 'Generate a new set of recovery codes.',
      successDescription: 'ok',
    })
    .output(RecoveryCodeListSchema),
  postUserOtpSms: oc.route({
    method: 'POST',
    path: '/user/otp/sms',
    tags: ['TwoFactorAuth'],
    summary: 'Enable two factor auth using sms',
    description: 'Enables two factor authentication with sms.',
    successDescription: 'ok',
  }),
  deleteUserOtpSms: oc.route({
    method: 'DELETE',
    path: '/user/otp/sms',
    tags: ['TwoFactorAuth'],
    summary: 'Disable two factor authentication',
    description: 'Disables two factor authentication.',
    successStatus: 204,
    successDescription: 'no content',
  }),
  postUserOtpSmsReceive: oc.route({
    method: 'POST',
    path: '/user/otp/sms/receive',
    tags: ['OTPs'],
    summary: 'Receive an OTP per sms',
    description: "Sends an OTP to the user's mobile phone.",
    successStatus: 204,
    successDescription: 'no content',
  }),
  postUserOtpVerifyOtp: oc
    .route({
      method: 'POST',
      path: '/user/otp/verify/{otp}',
      tags: ['OTPs'],
      summary: 'Verify user by providing an OTP',
      description:
        'It verifies the user once a valid OTP is provided. It gives back a session token, essentially logging in the user.',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ otp: z.string() })),
  postUserdataValidate: oc
    .route({
      method: 'POST',
      path: '/userdata/validate',
      tags: ['Userdata'],
      summary: 'Validate user data',
      description: 'Validates user data (Userdata)',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ userdata: z.string().exactOptional() })),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'Retrieve all users',
      description:
        'Returns a list of users that the are accessible to the current user (all users in the current user’s projects, essentially).',
      successDescription: 'ok',
    })
    .input(
      z.object({
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(UserListSchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['Users'],
      summary: 'Create a user',
      description: 'Creates a user.',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        avatar: z.file().exactOptional(),
        company_name: z.string().exactOptional(),
        company_url: z.string().exactOptional(),
        customdata: z.object({}).exactOptional(),
        emails: z.array(EmailInputSchema),
        first_name: z.string(),
        last_name: z.string(),
        level: z.string().exactOptional(),
        password: z.string().exactOptional(),
        phone_number: z.string().exactOptional(),
        social_accounts: z.object({}).exactOptional(),
        timezone: z.string().exactOptional(),
        title: z.string().exactOptional(),
        two_factor_auth: z.string().exactOptional(),
        verified_at: z.iso.datetime({ offset: true }).exactOptional(),
        invitation_id: z.uuid().exactOptional(),
        nonce: z.string().exactOptional(),
      }),
    )
    .output(UserSchema),
  getUsersId: oc
    .route({
      method: 'GET',
      path: '/users/{id}',
      tags: ['Users'],
      summary: 'Retrieve a user',
      description: 'Returns a single user if the user has access',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(UserSchema),
  getUsersIdCustomdata: oc
    .route({
      method: 'GET',
      path: '/users/{id}/customdata',
      tags: ['Users'],
      summary: 'Retrieve the custom metadata of a user',
      description: 'Provides the custom metadata stored for this user in json format',
      successDescription: 'ok',
    })
    .input(z.object({ id: z.uuid() })),
  postVerifyEmail: oc
    .route({
      method: 'POST',
      path: '/verify-email',
      tags: ['UserVerificationTokens'],
      summary: 'Create an email verification request',
      description: 'Creates an email verification request',
      successStatus: 201,
      successDescription: 'created',
    })
    .input(
      z.object({
        login: z.string(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    ),
  putVerifyEmail: oc
    .route({
      method: 'PUT',
      path: '/verify-email',
      tags: ['UserVerificationTokens'],
      summary: 'Verify a user using an email verification token',
      description: 'Consumes an email verification token and verifies the user associated with it.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        user_token: z.string().meta({ description: 'User verification token', writeOnly: true }),
      }),
    ),
  getVirtualCircuitsIdEvents: oc
    .route({
      method: 'GET',
      path: '/virtual-circuits/{id}/events',
      tags: ['Events'],
      summary: 'Retrieve virtual circuit events',
      description: 'Returns a list of the virtual circuit events',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(EventSchema),
  getVirtualCircuitsId: oc
    .route({
      method: 'GET',
      path: '/virtual-circuits/{id}',
      tags: ['Interconnections'],
      summary: 'Get a virtual circuit',
      description: 'Get the details of a virtual circuit',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(VirtualCircuitSchema),
  putVirtualCircuitsId: oc
    .route({
      method: 'PUT',
      path: '/virtual-circuits/{id}',
      tags: ['Interconnections'],
      summary: 'Update a virtual circuit',
      description: 'Update the details of a virtual circuit.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(VirtualCircuitSchema),
  deleteVirtualCircuitsId: oc
    .route({
      method: 'DELETE',
      path: '/virtual-circuits/{id}',
      tags: ['Interconnections'],
      summary: 'Delete a virtual circuit',
      description: 'Delete a virtual circuit from a Dedicated Port.',
      successStatus: 202,
      successDescription: 'accepted',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(VirtualCircuitSchema),
  getVirtualNetworksId: oc
    .route({
      method: 'GET',
      path: '/virtual-networks/{id}',
      tags: ['VLANs'],
      summary: 'Get a virtual network',
      description: 'Get a virtual network.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(VirtualNetworkSchema),
  deleteVirtualNetworksId: oc
    .route({
      method: 'DELETE',
      path: '/virtual-networks/{id}',
      tags: ['VLANs'],
      summary: 'Delete a virtual network',
      description: 'Deletes a virtual network.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(VirtualNetworkSchema),
  getVrfsId: oc
    .route({
      method: 'GET',
      path: '/vrfs/{id}',
      tags: ['VRFs'],
      summary: 'Retrieve a VRF',
      description: 'Returns a single VRF resource',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(VrfSchema),
  putVrfsId: oc
    .route({
      method: 'PUT',
      path: '/vrfs/{id}',
      tags: ['VRFs'],
      summary: 'Update the VRF',
      description: 'Updates the VRF.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        bgp_dynamic_neighbors_enabled: z
          .boolean()
          .meta({ description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF' })
          .exactOptional(),
        bgp_dynamic_neighbors_export_route_map: z
          .boolean()
          .meta({ description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors' })
          .exactOptional(),
        bgp_dynamic_neighbors_bfd_enabled: z
          .boolean()
          .meta({ description: 'Toggle BFD on dynamic bgp neighbors sessions' })
          .exactOptional(),
        description: z.string().exactOptional(),
        ip_ranges: z
          .array(z.string())
          .meta({
            description:
              'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
          })
          .exactOptional(),
        local_asn: z
          .int32()
          .meta({
            description:
              "The new `local_asn` value for the VRF. This field cannot be updated when there are active Interconnection Virtual Circuits associated to the VRF, or if any of the VLANs of the VRF's metal gateway has been assigned on an instance.",
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VrfSchema),
  deleteVrfsId: oc
    .route({
      method: 'DELETE',
      path: '/vrfs/{id}',
      tags: ['VRFs'],
      summary: 'Delete the VRF',
      description: 'Deletes the VRF',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(z.object({ id: z.uuid() })),
  getVrfsIdIps: oc
    .route({
      method: 'GET',
      path: '/vrfs/{id}/ips',
      tags: ['VRFs'],
      summary: 'Retrieve all VRF IP Reservations in the VRF',
      description: 'Returns the list of VRF IP Reservations for the VRF.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(VrfIpReservationListSchema),
  getVrfsVrfIdIpsId: oc
    .route({
      method: 'GET',
      path: '/vrfs/{vrf_id}/ips/{id}',
      tags: ['VRFs'],
      summary: 'Retrieve all VRF IP Reservations in the VRF',
      description: 'Returns the IP Reservation for the VRF.',
      successDescription: 'ok',
    })
    .input(
      z.object({
        vrf_id: z.uuid(),
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(VrfIpReservationSchema),
  getVrfsIdRoutes: oc
    .route({
      method: 'GET',
      path: '/vrfs/{id}/routes',
      tags: ['VRFs'],
      summary: 'Retrieve all routes in the VRF',
      description: 'Returns the list of routes for the VRF',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(VrfRouteListSchema),
  postVrfsIdRoutes: oc
    .route({
      method: 'POST',
      path: '/vrfs/{id}/routes',
      tags: ['VRFs'],
      summary: 'Create a VRF route',
      description:
        'Create a route in a VRF. Currently only static default routes are supported.\n\nNotice: VRFs are a test feature currently under active development, and only available to certain users. Please contact Customer Success for more information.\n',
    })
    .input(
      z.object({
        id: z.uuid(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        prefix: z
          .string()
          .meta({
            description:
              'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
            examples: ['0.0.0.0/0'],
          }),
        next_hop: z
          .ipv4()
          .meta({
            description: 'The IPv4 address within the VRF of the host that will handle this route',
            examples: ['192.168.1.254'],
          }),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VrfRouteSchema),
}
