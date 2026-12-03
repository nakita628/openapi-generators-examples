import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuthTokenListSchema,
  AuthTokenSchema,
  BatchesListSchema,
  BgpConfigRequestInputDeploymentTypeSchema,
  BgpConfigSchema,
  BgpSessionListSchema,
  CreateDeviceRequestSchema,
  CreateMetalGatewayRequestSchema,
  CreateOrganizationInterconnectionRequestSchema,
  CreateSelfServiceReservationRequestPeriodSchema,
  DeviceListSchema,
  DeviceSchema,
  EventListSchema,
  FacilityListSchema,
  FindIPReservationsTypesParameterInnerSchema,
  FindMetalGatewayById200ResponseSchema,
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindProjectHardwareReservationsProvisionableParameterSchema,
  FindProjectHardwareReservationsStateParameterSchema,
  FirmwareSetListResponseSchema,
  GlobalBgpRangeListSchema,
  HardwareReservationListSchema,
  IPReservationListSchema,
  InstancesBatchCreateInputBatchesInnerSchema,
  InterconnectionListSchema,
  InterconnectionSchema,
  InvitationListSchema,
  InvitationRolesInnerSchema,
  InvitationSchema,
  LicenseListSchema,
  LicenseSchema,
  MembershipListSchema,
  MetalGatewayListSchema,
  PlanListSchema,
  ProjectCreateFromRootInputTypeSchema,
  ProjectListSchema,
  ProjectSchema,
  ProjectUsageListSchema,
  RequestIPReservation201ResponseSchema,
  RequestIPReservationRequestSchema,
  SSHKeyListSchema,
  SSHKeySchema,
  SelfServiceReservationItemRequestSchema,
  SelfServiceReservationListSchema,
  SelfServiceReservationResponseSchema,
  SpotMarketRequestCreateInputInstanceParametersSchema,
  SpotMarketRequestListSchema,
  SpotMarketRequestSchema,
  TransferRequestSchema,
  VirtualNetworkListSchema,
  VirtualNetworkSchema,
  VrfListSchema,
  VrfSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(ProjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(
      z.object({
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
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
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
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
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProjectsIdApiKeys: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(AuthTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdApiKeys: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        description: z.string().exactOptional(),
        read_only: z.boolean().exactOptional(),
      }),
    )
    .output(AuthTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdBatches: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(BatchesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdBgpConfig: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(BgpConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdBgpConfigs: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdBgpSessions: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(BgpSessionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdCustomdata: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProjectsIdDevices: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        search: z.string().exactOptional(),
        categories: z.array(FindOrganizationDevicesCategoriesParameterInnerSchema).exactOptional(),
        facility: z.string().exactOptional(),
        metro: z.string().exactOptional(),
        hostname: z.string().exactOptional(),
        reserved: z.boolean().exactOptional(),
        tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        has_termination_time: z.boolean().exactOptional(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(DeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdDevices: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        body: CreateDeviceRequestSchema,
      }),
    )
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdDevicesBatch: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        batches: z.array(InstancesBatchCreateInputBatchesInnerSchema).exactOptional(),
      }),
    )
    .output(BatchesListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdEvents: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdFacilities: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(FacilityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdFirmwareSets: t.procedure
    .input(
      z.object({ id: z.uuid(), page: z.int().exactOptional(), per_page: z.int().exactOptional() }),
    )
    .output(FirmwareSetListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdGlobalBgpRanges: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(GlobalBgpRangeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdHardwareReservations: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        query: z.string().exactOptional(),
        state: FindProjectHardwareReservationsStateParameterSchema.exactOptional(),
        provisionable: FindProjectHardwareReservationsProvisionableParameterSchema.exactOptional(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(HardwareReservationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdIps: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        types: z.array(FindIPReservationsTypesParameterInnerSchema).exactOptional(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(250).exactOptional(),
      }),
    )
    .output(IPReservationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdIps: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        body: RequestIPReservationRequestSchema,
      }),
    )
    .output(RequestIPReservation201ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdLicenses: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(LicenseListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdLicenses: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        description: z.string().exactOptional(),
        licensee_product_id: z.string().exactOptional(),
        size: z.number().exactOptional(),
      }),
    )
    .output(LicenseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdPlans: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PlanListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdSpotMarketRequests: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SpotMarketRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdSpotMarketRequests: t.procedure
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
    .output(SpotMarketRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdSshKeys: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        query: z.string().exactOptional(),
        include: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SSHKeyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdSshKeys: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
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
    .output(SSHKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdTransfers: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        target_organization_id: z.uuid().exactOptional(),
      }),
    )
    .output(TransferRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdUsages: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'created[after]': z.string().exactOptional(),
        'created[before]': z.string().exactOptional(),
      }),
    )
    .output(ProjectUsageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdVirtualNetworks: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        facility: z.string().exactOptional(),
        metro: z.string().exactOptional(),
      }),
    )
    .output(VirtualNetworkListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdVirtualNetworks: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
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
    .output(VirtualNetworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdVrfs: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        metro: z.string().exactOptional(),
      }),
    )
    .output(VrfListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdVrfs: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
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
    .output(VrfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdConnections: t.procedure
    .input(
      z.object({
        project_id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(InterconnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdConnections: t.procedure
    .input(
      z.object({
        project_id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        body: CreateOrganizationInterconnectionRequestSchema,
      }),
    )
    .output(InterconnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdInvitations: t.procedure
    .input(
      z.object({
        include: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
        project_id: z.uuid(),
      }),
    )
    .output(InvitationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdInvitations: t.procedure
    .input(
      z.object({
        project_id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        invitee: z.email(),
        message: z.string().exactOptional(),
        organization_id: z.uuid().exactOptional(),
        projects_ids: z.array(z.uuid()).exactOptional(),
        roles: z.array(InvitationRolesInnerSchema).exactOptional(),
      }),
    )
    .output(InvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIpsIdCustomdata: t.procedure
    .input(z.object({ project_id: z.uuid(), id: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdMemberships: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        include: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
        project_id: z.uuid(),
      }),
    )
    .output(MembershipListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdMetalGateways: t.procedure
    .input(
      z.object({
        project_id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(MetalGatewayListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdMetalGateways: t.procedure
    .input(
      z.object({
        project_id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
        body: CreateMetalGatewayRequestSchema,
      }),
    )
    .output(FindMetalGatewayById200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdSelfServiceReservations: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
        project_id: z.uuid(),
        categories: z.array(FindOrganizationDevicesCategoriesParameterInnerSchema).exactOptional(),
      }),
    )
    .output(SelfServiceReservationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdSelfServiceReservations: t.procedure
    .input(
      z.object({
        project_id: z.uuid(),
        item: z.array(SelfServiceReservationItemRequestSchema).exactOptional(),
        notes: z.string().exactOptional(),
        period: CreateSelfServiceReservationRequestPeriodSchema.exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(SelfServiceReservationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdSelfServiceReservationsId: t.procedure
    .input(z.object({ id: z.uuid(), project_id: z.uuid() }))
    .output(SelfServiceReservationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
