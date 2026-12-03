import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AgentAuthenticationResponseSchema,
  AgentConfigSchema,
  AgentConnectorRequestSchema,
  AgentConnectorSchema,
  AgentPSSODeviceRegistrationRequestSchema,
  AgentPSSODeviceRegistrationResponseSchema,
  AgentPSSODeviceStateSchema,
  AgentPSSOUserRegistrationRequestSchema,
  AgentTokenResponseSchema,
  AppleIndependentSecureEnclaveRequestSchema,
  AppleIndependentSecureEnclaveSchema,
  ConnectorSchema,
  DeviceAccessGroupRequestSchema,
  DeviceAccessGroupSchema,
  DeviceFactsOSFamilySchema,
  DeviceFactsRequestSchema,
  DeviceSummarySchema,
  DeviceUserBindingRequestSchema,
  DeviceUserBindingSchema,
  EndpointDeviceDetailsSchema,
  EndpointDeviceRequestSchema,
  EndpointDeviceSchema,
  EnrollRequestSchema,
  EnrollmentTokenRequestSchema,
  EnrollmentTokenSchema,
  FleetConnectorRequestSchema,
  FleetConnectorSchema,
  GoogleChromeConnectorRequestSchema,
  GoogleChromeConnectorSchema,
  MDMConfigResponseSchema,
  MicrosoftIntuneConnectorRequestSchema,
  MicrosoftIntuneConnectorSchema,
  PaginatedAgentConnectorListSchema,
  PaginatedAppleIndependentSecureEnclaveListSchema,
  PaginatedConnectorListSchema,
  PaginatedDeviceAccessGroupListSchema,
  PaginatedDeviceUserBindingListSchema,
  PaginatedEndpointDeviceListSchema,
  PaginatedEnrollmentTokenListSchema,
  PaginatedFleetConnectorListSchema,
  PaginatedGoogleChromeConnectorListSchema,
  PaginatedMicrosoftIntuneConnectorListSchema,
  RACConnectionOverrideRequestSchema,
  TokenViewSchema,
  TypeCreateSchema,
  UsedBySchema,
  UserSelfSchema,
} from '../components'

const t = initTRPC.create()

export const endpointsRouter = t.router({
  getEndpointsAgentsConnectors: t.procedure
    .input(
      z.object({
        enabled: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedAgentConnectorListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectors: t.procedure
    .input(AgentConnectorRequestSchema)
    .output(AgentConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsConnectorsConnectorUuid: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(AgentConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsAgentsConnectorsConnectorUuid: t.procedure
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1),
        enabled: z.boolean().exactOptional(),
        snapshot_expiry: z.string().min(1).exactOptional(),
        auth_session_duration: z.string().min(1).exactOptional(),
        auth_terminate_session_on_expiry: z.boolean().exactOptional(),
        refresh_interval: z.string().min(1).exactOptional(),
        authorization_flow: z.uuid().nullable().exactOptional(),
        nss_uid_offset: z.int().min(0).max(2147483647).exactOptional(),
        nss_gid_offset: z.int().min(0).max(2147483647).exactOptional(),
        challenge_key: z.uuid().nullable().exactOptional(),
        challenge_idle_timeout: z.string().min(1).exactOptional(),
        challenge_trigger_check_in: z.boolean().exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
      }),
    )
    .output(AgentConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsAgentsConnectorsConnectorUuid: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsAgentsConnectorsConnectorUuid: t.procedure
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        enabled: z.boolean().exactOptional(),
        snapshot_expiry: z.string().min(1).exactOptional(),
        auth_session_duration: z.string().min(1).exactOptional(),
        auth_terminate_session_on_expiry: z.boolean().exactOptional(),
        refresh_interval: z.string().min(1).exactOptional(),
        authorization_flow: z.uuid().nullable().exactOptional(),
        nss_uid_offset: z.int().min(0).max(2147483647).exactOptional(),
        nss_gid_offset: z.int().min(0).max(2147483647).exactOptional(),
        challenge_key: z.uuid().nullable().exactOptional(),
        challenge_idle_timeout: z.string().min(1).exactOptional(),
        challenge_trigger_check_in: z.boolean().exactOptional(),
        jwt_federation_providers: z.array(z.int()).exactOptional(),
      }),
    )
    .output(AgentConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectorsConnectorUuidMdmConfig: t.procedure
    .input(
      z.object({
        connector_uuid: z.uuid(),
        platform: DeviceFactsOSFamilySchema,
        enrollment_token: z.uuid(),
      }),
    )
    .output(MDMConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsConnectorsConnectorUuidUsedBy: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsConnectorsAgentConfig: t.procedure.output(AgentConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEndpointsAgentsConnectorsAuthFed: t.procedure
    .input(z.object({ device: z.string() }))
    .output(AgentTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectorsAuthIa: t.procedure
    .input(z.object({ login_hint: z.string().exactOptional() }))
    .output(AgentAuthenticationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectorsCheckIn: t.procedure.input(DeviceFactsRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEndpointsAgentsConnectorsEnroll: t.procedure
    .input(EnrollRequestSchema)
    .output(AgentTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsEnrollmentTokens: t.procedure
    .input(
      z.object({
        connector: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        token_uuid: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedEnrollmentTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsEnrollmentTokens: t.procedure
    .input(EnrollmentTokenRequestSchema)
    .output(EnrollmentTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsEnrollmentTokensTokenUuid: t.procedure
    .input(z.object({ token_uuid: z.uuid() }))
    .output(EnrollmentTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsAgentsEnrollmentTokensTokenUuid: t.procedure
    .input(
      z.object({
        token_uuid: z.uuid(),
        device_group: z.uuid().nullable().exactOptional(),
        connector: z.uuid(),
        name: z.string().min(1),
        expiring: z.boolean().exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(EnrollmentTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsAgentsEnrollmentTokensTokenUuid: t.procedure
    .input(z.object({ token_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsAgentsEnrollmentTokensTokenUuid: t.procedure
    .input(
      z.object({
        token_uuid: z.uuid(),
        device_group: z.uuid().nullable().exactOptional(),
        connector: z.uuid().exactOptional(),
        name: z.string().min(1).exactOptional(),
        expiring: z.boolean().exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(EnrollmentTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsEnrollmentTokensTokenUuidUsedBy: t.procedure
    .input(z.object({ token_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsEnrollmentTokensTokenUuidViewKey: t.procedure
    .input(z.object({ token_uuid: z.uuid() }))
    .output(TokenViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsPssoIse: t.procedure
    .input(
      z.object({
        apple_enclave_key_id: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        user: z.int().exactOptional(),
      }),
    )
    .output(PaginatedAppleIndependentSecureEnclaveListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsPssoIse: t.procedure
    .input(AppleIndependentSecureEnclaveRequestSchema)
    .output(AppleIndependentSecureEnclaveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsPssoIseUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(AppleIndependentSecureEnclaveSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsAgentsPssoIseUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        user: z.int().meta({ description: 'The user that this device belongs to.' }),
        apple_secure_enclave_key: z.string().min(1),
        apple_enclave_key_id: z.string().min(1),
        device_type: z.string().min(1),
      }),
    )
    .output(AppleIndependentSecureEnclaveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsAgentsPssoIseUuid: t.procedure.input(z.object({ uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEndpointsAgentsPssoIseUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        user: z
          .int()
          .meta({ description: 'The user that this device belongs to.' })
          .exactOptional(),
        apple_secure_enclave_key: z.string().min(1).exactOptional(),
        apple_enclave_key_id: z.string().min(1).exactOptional(),
        device_type: z.string().min(1).exactOptional(),
      }),
    )
    .output(AppleIndependentSecureEnclaveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsPssoIseUuidUsedBy: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsPssoRegisterDevice: t.procedure.output(AgentPSSODeviceStateSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEndpointsAgentsPssoRegisterDevice: t.procedure
    .input(AgentPSSODeviceRegistrationRequestSchema)
    .output(AgentPSSODeviceRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsAgentsPssoRegisterDevice: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEndpointsAgentsPssoRegisterUser: t.procedure
    .input(AgentPSSOUserRegistrationRequestSchema)
    .output(UserSelfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsConnectors: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedConnectorListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsConnectorsConnectorUuid: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsConnectorsConnectorUuid: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsConnectorsConnectorUuidUsedBy: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsConnectorsTypes: t.procedure.output(z.array(TypeCreateSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEndpointsDeviceAccessGroups: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedDeviceAccessGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsDeviceAccessGroups: t.procedure
    .input(DeviceAccessGroupRequestSchema)
    .output(DeviceAccessGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceAccessGroupsPbmUuid: t.procedure
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(DeviceAccessGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsDeviceAccessGroupsPbmUuid: t.procedure
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        name: z.string().min(1),
        attributes: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(DeviceAccessGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsDeviceAccessGroupsPbmUuid: t.procedure
    .input(z.object({ pbm_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsDeviceAccessGroupsPbmUuid: t.procedure
    .input(
      z.object({
        pbm_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(DeviceAccessGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceAccessGroupsPbmUuidUsedBy: t.procedure
    .input(z.object({ pbm_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceBindings: t.procedure
    .input(
      z.object({
        enabled: z.boolean().exactOptional(),
        order: z.int().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        policy: z.uuid().exactOptional(),
        policy__isnull: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
        target: z.uuid().exactOptional(),
        target_in: z.array(z.uuid()).exactOptional(),
        timeout: z.int().exactOptional(),
      }),
    )
    .output(PaginatedDeviceUserBindingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsDeviceBindings: t.procedure
    .input(DeviceUserBindingRequestSchema)
    .output(DeviceUserBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceBindingsPolicyBindingUuid: t.procedure
    .input(z.object({ policy_binding_uuid: z.uuid() }))
    .output(DeviceUserBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsDeviceBindingsPolicyBindingUuid: t.procedure
    .input(
      z.object({
        policy_binding_uuid: z.uuid(),
        policy: z.uuid().nullable().exactOptional(),
        group: z.uuid().nullable().exactOptional(),
        user: z.int().nullable().exactOptional(),
        target: z.uuid(),
        negate: z
          .boolean()
          .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        dry_run: z
          .boolean()
          .meta({ description: 'Execute the policy but ignore its result.' })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647),
        timeout: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'Timeout after which Policy execution is terminated.' })
          .exactOptional(),
        failure_result: z
          .boolean()
          .meta({ description: 'Result if the Policy execution fails.' })
          .exactOptional(),
        is_primary: z.boolean().exactOptional(),
      }),
    )
    .output(DeviceUserBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsDeviceBindingsPolicyBindingUuid: t.procedure
    .input(z.object({ policy_binding_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsDeviceBindingsPolicyBindingUuid: t.procedure
    .input(
      z.object({
        policy_binding_uuid: z.uuid(),
        policy: z.uuid().nullable().exactOptional(),
        group: z.uuid().nullable().exactOptional(),
        user: z.int().nullable().exactOptional(),
        target: z.uuid().exactOptional(),
        negate: z
          .boolean()
          .meta({ description: 'Negates the outcome of the policy. Messages are unaffected.' })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        dry_run: z
          .boolean()
          .meta({ description: 'Execute the policy but ignore its result.' })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647).exactOptional(),
        timeout: z
          .int()
          .min(0)
          .max(2147483647)
          .meta({ description: 'Timeout after which Policy execution is terminated.' })
          .exactOptional(),
        failure_result: z
          .boolean()
          .meta({ description: 'Result if the Policy execution fails.' })
          .exactOptional(),
        is_primary: z.boolean().exactOptional(),
      }),
    )
    .output(DeviceUserBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceBindingsPolicyBindingUuidUsedBy: t.procedure
    .input(z.object({ policy_binding_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDevices: t.procedure
    .input(
      z.object({
        identifier: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedEndpointDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsDevices: t.procedure
    .input(EndpointDeviceRequestSchema)
    .output(EndpointDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDevicesDeviceUuid: t.procedure
    .input(z.object({ device_uuid: z.uuid() }))
    .output(EndpointDeviceDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsDevicesDeviceUuid: t.procedure
    .input(
      z.object({
        device_uuid: z.uuid(),
        name: z.string().min(1),
        access_group: z.uuid().nullable().exactOptional(),
        access_group_obj: DeviceAccessGroupRequestSchema.exactOptional(),
        expiring: z.boolean().exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
        rac: RACConnectionOverrideRequestSchema.nullable(),
      }),
    )
    .output(EndpointDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsDevicesDeviceUuid: t.procedure
    .input(z.object({ device_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsDevicesDeviceUuid: t.procedure
    .input(
      z.object({
        device_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        access_group: z.uuid().nullable().exactOptional(),
        access_group_obj: DeviceAccessGroupRequestSchema.exactOptional(),
        expiring: z.boolean().exactOptional(),
        expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        attributes: z.record(z.string(), z.any()).exactOptional(),
        rac: RACConnectionOverrideRequestSchema.nullable().exactOptional(),
      }),
    )
    .output(EndpointDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDevicesDeviceUuidUsedBy: t.procedure
    .input(z.object({ device_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDevicesSummary: t.procedure.output(DeviceSummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEndpointsFleetConnectors: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedFleetConnectorListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsFleetConnectors: t.procedure
    .input(FleetConnectorRequestSchema)
    .output(FleetConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsFleetConnectorsConnectorUuid: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(FleetConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsFleetConnectorsConnectorUuid: t.procedure
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1),
        enabled: z.boolean().exactOptional(),
        url: z.url().min(1).max(200),
        token: z.string().min(1).meta({ writeOnly: true }),
        headers_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
          })
          .exactOptional(),
        map_users: z.boolean().exactOptional(),
        map_teams_access_group: z.boolean().exactOptional(),
      }),
    )
    .output(FleetConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsFleetConnectorsConnectorUuid: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsFleetConnectorsConnectorUuid: t.procedure
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        enabled: z.boolean().exactOptional(),
        url: z.url().min(1).max(200).exactOptional(),
        token: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        headers_mapping: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
          })
          .exactOptional(),
        map_users: z.boolean().exactOptional(),
        map_teams_access_group: z.boolean().exactOptional(),
      }),
    )
    .output(FleetConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsFleetConnectorsConnectorUuidUsedBy: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsGoogleChromeConnectors: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedGoogleChromeConnectorListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsGoogleChromeConnectors: t.procedure
    .input(GoogleChromeConnectorRequestSchema)
    .output(GoogleChromeConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsGoogleChromeConnectorsConnectorUuid: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(GoogleChromeConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsGoogleChromeConnectorsConnectorUuid: t.procedure
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1),
        enabled: z.boolean().exactOptional(),
        credentials: z.record(z.string(), z.any()),
      }),
    )
    .output(GoogleChromeConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsGoogleChromeConnectorsConnectorUuid: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsGoogleChromeConnectorsConnectorUuid: t.procedure
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        enabled: z.boolean().exactOptional(),
        credentials: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(GoogleChromeConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsGoogleChromeConnectorsConnectorUuidUsedBy: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsMicrosoftIntuneConnectors: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedMicrosoftIntuneConnectorListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsMicrosoftIntuneConnectors: t.procedure
    .input(MicrosoftIntuneConnectorRequestSchema)
    .output(MicrosoftIntuneConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsMicrosoftIntuneConnectorsConnectorUuid: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(MicrosoftIntuneConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsMicrosoftIntuneConnectorsConnectorUuid: t.procedure
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1),
        enabled: z.boolean().exactOptional(),
        client_id: z.string().min(1),
        client_secret: z.string().min(1).meta({ writeOnly: true }),
        tenant_id: z.string().min(1),
        certificate_authorities: z
          .array(z.uuid())
          .meta({
            description:
              'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
          })
          .exactOptional(),
      }),
    )
    .output(MicrosoftIntuneConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsMicrosoftIntuneConnectorsConnectorUuid: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsMicrosoftIntuneConnectorsConnectorUuid: t.procedure
    .input(
      z.object({
        connector_uuid: z.uuid(),
        name: z.string().min(1).exactOptional(),
        enabled: z.boolean().exactOptional(),
        client_id: z.string().min(1).exactOptional(),
        client_secret: z.string().min(1).meta({ writeOnly: true }).exactOptional(),
        tenant_id: z.string().min(1).exactOptional(),
        certificate_authorities: z
          .array(z.uuid())
          .meta({
            description:
              'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
          })
          .exactOptional(),
      }),
    )
    .output(MicrosoftIntuneConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsMicrosoftIntuneConnectorsConnectorUuidUsedBy: t.procedure
    .input(z.object({ connector_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
