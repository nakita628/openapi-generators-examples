import { os } from '@orpc/server'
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

export const getEndpointsAgentsConnectors = os
  .route({
    method: 'GET',
    path: '/endpoints/agents/connectors/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    z.object({
      enabled: z.stringbool().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedAgentConnectorListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsAgentsConnectors = os
  .route({
    method: 'POST',
    path: '/endpoints/agents/connectors/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 201,
  })
  .input(AgentConnectorRequestSchema)
  .output(AgentConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsAgentsConnectorsConnectorUuid = os
  .route({
    method: 'GET',
    path: '/endpoints/agents/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .output(AgentConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsAgentsConnectorsConnectorUuid = os
  .route({
    method: 'PUT',
    path: '/endpoints/agents/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointsAgentsConnectorsConnectorUuid = os
  .route({
    method: 'DELETE',
    path: '/endpoints/agents/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsAgentsConnectorsConnectorUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/agents/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsAgentsConnectorsConnectorUuidMdmConfig = os
  .route({
    method: 'POST',
    path: '/endpoints/agents/connectors/{connector_uuid}/mdm_config/',
    tags: ['endpoints'],
    description: 'Generate configuration for MDM systems to deploy authentik Agent',
  })
  .input(
    z.object({
      connector_uuid: z.uuid(),
      platform: DeviceFactsOSFamilySchema,
      enrollment_token: z.uuid(),
    }),
  )
  .output(MDMConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsAgentsConnectorsConnectorUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/endpoints/agents/connectors/{connector_uuid}/used_by/',
    tags: ['endpoints'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsAgentsConnectorsAgentConfig = os
  .route({
    method: 'GET',
    path: '/endpoints/agents/connectors/agent_config/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .output(AgentConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsAgentsConnectorsAuthFed = os
  .route({
    method: 'POST',
    path: '/endpoints/agents/connectors/auth_fed/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(z.object({ device: z.string() }))
  .output(AgentTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsAgentsConnectorsAuthIa = os
  .route({
    method: 'POST',
    path: '/endpoints/agents/connectors/auth_ia/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(z.object({ login_hint: z.string().exactOptional() }))
  .output(AgentAuthenticationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsAgentsConnectorsCheckIn = os
  .route({
    method: 'POST',
    path: '/endpoints/agents/connectors/check_in/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 204,
    successDescription: 'Successfully checked in',
  })
  .input(DeviceFactsRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsAgentsConnectorsEnroll = os
  .route({
    method: 'POST',
    path: '/endpoints/agents/connectors/enroll/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(EnrollRequestSchema)
  .output(AgentTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsAgentsEnrollmentTokens = os
  .route({
    method: 'GET',
    path: '/endpoints/agents/enrollment_tokens/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    z.object({
      connector: z.uuid().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      token_uuid: z.uuid().exactOptional(),
    }),
  )
  .output(PaginatedEnrollmentTokenListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsAgentsEnrollmentTokens = os
  .route({
    method: 'POST',
    path: '/endpoints/agents/enrollment_tokens/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 201,
  })
  .input(EnrollmentTokenRequestSchema)
  .output(EnrollmentTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsAgentsEnrollmentTokensTokenUuid = os
  .route({
    method: 'GET',
    path: '/endpoints/agents/enrollment_tokens/{token_uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(z.object({ token_uuid: z.uuid() }))
  .output(EnrollmentTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsAgentsEnrollmentTokensTokenUuid = os
  .route({
    method: 'PUT',
    path: '/endpoints/agents/enrollment_tokens/{token_uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointsAgentsEnrollmentTokensTokenUuid = os
  .route({
    method: 'DELETE',
    path: '/endpoints/agents/enrollment_tokens/{token_uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ token_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsAgentsEnrollmentTokensTokenUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/agents/enrollment_tokens/{token_uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsAgentsEnrollmentTokensTokenUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/endpoints/agents/enrollment_tokens/{token_uuid}/used_by/',
    tags: ['endpoints'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ token_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsAgentsEnrollmentTokensTokenUuidViewKey = os
  .route({
    method: 'GET',
    path: '/endpoints/agents/enrollment_tokens/{token_uuid}/view_key/',
    tags: ['endpoints'],
    description: 'Return token key and log access',
  })
  .input(z.object({ token_uuid: z.uuid() }))
  .output(TokenViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsAgentsPssoIse = os
  .route({
    method: 'GET',
    path: '/endpoints/agents/psso/ise/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    z.object({
      apple_enclave_key_id: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedAppleIndependentSecureEnclaveListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsAgentsPssoIse = os
  .route({
    method: 'POST',
    path: '/endpoints/agents/psso/ise/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 201,
  })
  .input(AppleIndependentSecureEnclaveRequestSchema)
  .output(AppleIndependentSecureEnclaveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsAgentsPssoIseUuid = os
  .route({
    method: 'GET',
    path: '/endpoints/agents/psso/ise/{uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(AppleIndependentSecureEnclaveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsAgentsPssoIseUuid = os
  .route({
    method: 'PUT',
    path: '/endpoints/agents/psso/ise/{uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointsAgentsPssoIseUuid = os
  .route({
    method: 'DELETE',
    path: '/endpoints/agents/psso/ise/{uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsAgentsPssoIseUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/agents/psso/ise/{uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    z.object({
      uuid: z.uuid(),
      user: z.int().meta({ description: 'The user that this device belongs to.' }).exactOptional(),
      apple_secure_enclave_key: z.string().min(1).exactOptional(),
      apple_enclave_key_id: z.string().min(1).exactOptional(),
      device_type: z.string().min(1).exactOptional(),
    }),
  )
  .output(AppleIndependentSecureEnclaveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsAgentsPssoIseUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/endpoints/agents/psso/ise/{uuid}/used_by/',
    tags: ['endpoints'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsAgentsPssoRegisterDevice = os
  .route({ method: 'GET', path: '/endpoints/agents/psso/register/device/', tags: ['endpoints'] })
  .output(AgentPSSODeviceStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsAgentsPssoRegisterDevice = os
  .route({ method: 'POST', path: '/endpoints/agents/psso/register/device/', tags: ['endpoints'] })
  .input(AgentPSSODeviceRegistrationRequestSchema)
  .output(AgentPSSODeviceRegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointsAgentsPssoRegisterDevice = os
  .route({
    method: 'DELETE',
    path: '/endpoints/agents/psso/register/device/',
    tags: ['endpoints'],
    description:
      "Clear this device's Platform SSO registration, used when the configuration\nprofile is removed from the device. The device stays enrolled otherwise.",
    successStatus: 204,
    successDescription: 'No response body',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsAgentsPssoRegisterUser = os
  .route({ method: 'POST', path: '/endpoints/agents/psso/register/user/', tags: ['endpoints'] })
  .input(AgentPSSOUserRegistrationRequestSchema)
  .output(UserSelfSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsConnectors = os
  .route({
    method: 'GET',
    path: '/endpoints/connectors/',
    tags: ['endpoints'],
    description: 'Connector Viewset',
  })
  .input(
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedConnectorListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsConnectorsConnectorUuid = os
  .route({
    method: 'GET',
    path: '/endpoints/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'Connector Viewset',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .output(ConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointsConnectorsConnectorUuid = os
  .route({
    method: 'DELETE',
    path: '/endpoints/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'Connector Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsConnectorsConnectorUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/endpoints/connectors/{connector_uuid}/used_by/',
    tags: ['endpoints'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsConnectorsTypes = os
  .route({
    method: 'GET',
    path: '/endpoints/connectors/types/',
    tags: ['endpoints'],
    description: 'Get all creatable types',
  })
  .output(z.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDeviceAccessGroups = os
  .route({
    method: 'GET',
    path: '/endpoints/device_access_groups/',
    tags: ['endpoints'],
    description: 'DeviceAccessGroup Viewset',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pbm_uuid: z.uuid().exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedDeviceAccessGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsDeviceAccessGroups = os
  .route({
    method: 'POST',
    path: '/endpoints/device_access_groups/',
    tags: ['endpoints'],
    description: 'DeviceAccessGroup Viewset',
    successStatus: 201,
  })
  .input(DeviceAccessGroupRequestSchema)
  .output(DeviceAccessGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDeviceAccessGroupsPbmUuid = os
  .route({
    method: 'GET',
    path: '/endpoints/device_access_groups/{pbm_uuid}/',
    tags: ['endpoints'],
    description: 'DeviceAccessGroup Viewset',
  })
  .input(z.object({ pbm_uuid: z.uuid() }))
  .output(DeviceAccessGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsDeviceAccessGroupsPbmUuid = os
  .route({
    method: 'PUT',
    path: '/endpoints/device_access_groups/{pbm_uuid}/',
    tags: ['endpoints'],
    description: 'DeviceAccessGroup Viewset',
  })
  .input(
    z.object({
      pbm_uuid: z.uuid(),
      name: z.string().min(1),
      attributes: z.record(z.string(), z.any()).exactOptional(),
    }),
  )
  .output(DeviceAccessGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointsDeviceAccessGroupsPbmUuid = os
  .route({
    method: 'DELETE',
    path: '/endpoints/device_access_groups/{pbm_uuid}/',
    tags: ['endpoints'],
    description: 'DeviceAccessGroup Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ pbm_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsDeviceAccessGroupsPbmUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/device_access_groups/{pbm_uuid}/',
    tags: ['endpoints'],
    description: 'DeviceAccessGroup Viewset',
  })
  .input(
    z.object({
      pbm_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      attributes: z.record(z.string(), z.any()).exactOptional(),
    }),
  )
  .output(DeviceAccessGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDeviceAccessGroupsPbmUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/endpoints/device_access_groups/{pbm_uuid}/used_by/',
    tags: ['endpoints'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ pbm_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDeviceBindings = os
  .route({
    method: 'GET',
    path: '/endpoints/device_bindings/',
    tags: ['endpoints'],
    description: 'PolicyBinding Viewset',
  })
  .input(
    z.object({
      enabled: z.stringbool().exactOptional(),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      policy: z.uuid().exactOptional(),
      policy__isnull: z.stringbool().exactOptional(),
      search: z.string().exactOptional(),
      target: z.uuid().exactOptional(),
      target_in: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedDeviceUserBindingListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsDeviceBindings = os
  .route({
    method: 'POST',
    path: '/endpoints/device_bindings/',
    tags: ['endpoints'],
    description: 'PolicyBinding Viewset',
    successStatus: 201,
  })
  .input(DeviceUserBindingRequestSchema)
  .output(DeviceUserBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDeviceBindingsPolicyBindingUuid = os
  .route({
    method: 'GET',
    path: '/endpoints/device_bindings/{policy_binding_uuid}/',
    tags: ['endpoints'],
    description: 'PolicyBinding Viewset',
  })
  .input(z.object({ policy_binding_uuid: z.uuid() }))
  .output(DeviceUserBindingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsDeviceBindingsPolicyBindingUuid = os
  .route({
    method: 'PUT',
    path: '/endpoints/device_bindings/{policy_binding_uuid}/',
    tags: ['endpoints'],
    description: 'PolicyBinding Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointsDeviceBindingsPolicyBindingUuid = os
  .route({
    method: 'DELETE',
    path: '/endpoints/device_bindings/{policy_binding_uuid}/',
    tags: ['endpoints'],
    description: 'PolicyBinding Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ policy_binding_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsDeviceBindingsPolicyBindingUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/device_bindings/{policy_binding_uuid}/',
    tags: ['endpoints'],
    description: 'PolicyBinding Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDeviceBindingsPolicyBindingUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/endpoints/device_bindings/{policy_binding_uuid}/used_by/',
    tags: ['endpoints'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ policy_binding_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDevices = os
  .route({
    method: 'GET',
    path: '/endpoints/devices/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(
    z.object({
      identifier: z.string().exactOptional(),
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedEndpointDeviceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsDevices = os
  .route({
    method: 'POST',
    path: '/endpoints/devices/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 201,
  })
  .input(EndpointDeviceRequestSchema)
  .output(EndpointDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDevicesDeviceUuid = os
  .route({
    method: 'GET',
    path: '/endpoints/devices/{device_uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .input(z.object({ device_uuid: z.uuid() }))
  .output(EndpointDeviceDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsDevicesDeviceUuid = os
  .route({
    method: 'PUT',
    path: '/endpoints/devices/{device_uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointsDevicesDeviceUuid = os
  .route({
    method: 'DELETE',
    path: '/endpoints/devices/{device_uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ device_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsDevicesDeviceUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/devices/{device_uuid}/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDevicesDeviceUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/endpoints/devices/{device_uuid}/used_by/',
    tags: ['endpoints'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ device_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDevicesSummary = os
  .route({
    method: 'GET',
    path: '/endpoints/devices/summary/',
    tags: ['endpoints'],
    description:
      'Mixin to add a used_by endpoint to return a list of all objects using this object',
  })
  .output(DeviceSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsFleetConnectors = os
  .route({
    method: 'GET',
    path: '/endpoints/fleet/connectors/',
    tags: ['endpoints'],
    description: 'FleetConnector Viewset',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedFleetConnectorListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsFleetConnectors = os
  .route({
    method: 'POST',
    path: '/endpoints/fleet/connectors/',
    tags: ['endpoints'],
    description: 'FleetConnector Viewset',
    successStatus: 201,
  })
  .input(FleetConnectorRequestSchema)
  .output(FleetConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsFleetConnectorsConnectorUuid = os
  .route({
    method: 'GET',
    path: '/endpoints/fleet/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'FleetConnector Viewset',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .output(FleetConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsFleetConnectorsConnectorUuid = os
  .route({
    method: 'PUT',
    path: '/endpoints/fleet/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'FleetConnector Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointsFleetConnectorsConnectorUuid = os
  .route({
    method: 'DELETE',
    path: '/endpoints/fleet/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'FleetConnector Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsFleetConnectorsConnectorUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/fleet/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'FleetConnector Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsFleetConnectorsConnectorUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/endpoints/fleet/connectors/{connector_uuid}/used_by/',
    tags: ['endpoints'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsGoogleChromeConnectors = os
  .route({
    method: 'GET',
    path: '/endpoints/google_chrome/connectors/',
    tags: ['endpoints'],
    description: 'GoogleChromeConnector Viewset',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedGoogleChromeConnectorListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsGoogleChromeConnectors = os
  .route({
    method: 'POST',
    path: '/endpoints/google_chrome/connectors/',
    tags: ['endpoints'],
    description: 'GoogleChromeConnector Viewset',
    successStatus: 201,
  })
  .input(GoogleChromeConnectorRequestSchema)
  .output(GoogleChromeConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsGoogleChromeConnectorsConnectorUuid = os
  .route({
    method: 'GET',
    path: '/endpoints/google_chrome/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'GoogleChromeConnector Viewset',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .output(GoogleChromeConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsGoogleChromeConnectorsConnectorUuid = os
  .route({
    method: 'PUT',
    path: '/endpoints/google_chrome/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'GoogleChromeConnector Viewset',
  })
  .input(
    z.object({
      connector_uuid: z.uuid(),
      name: z.string().min(1),
      enabled: z.boolean().exactOptional(),
      credentials: z.record(z.string(), z.any()),
    }),
  )
  .output(GoogleChromeConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointsGoogleChromeConnectorsConnectorUuid = os
  .route({
    method: 'DELETE',
    path: '/endpoints/google_chrome/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'GoogleChromeConnector Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsGoogleChromeConnectorsConnectorUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/google_chrome/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'GoogleChromeConnector Viewset',
  })
  .input(
    z.object({
      connector_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      enabled: z.boolean().exactOptional(),
      credentials: z.record(z.string(), z.any()).exactOptional(),
    }),
  )
  .output(GoogleChromeConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsGoogleChromeConnectorsConnectorUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/endpoints/google_chrome/connectors/{connector_uuid}/used_by/',
    tags: ['endpoints'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsMicrosoftIntuneConnectors = os
  .route({
    method: 'GET',
    path: '/endpoints/microsoft_intune/connectors/',
    tags: ['endpoints'],
    description: 'MicrosoftIntuneConnector Viewset',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedMicrosoftIntuneConnectorListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsMicrosoftIntuneConnectors = os
  .route({
    method: 'POST',
    path: '/endpoints/microsoft_intune/connectors/',
    tags: ['endpoints'],
    description: 'MicrosoftIntuneConnector Viewset',
    successStatus: 201,
  })
  .input(MicrosoftIntuneConnectorRequestSchema)
  .output(MicrosoftIntuneConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsMicrosoftIntuneConnectorsConnectorUuid = os
  .route({
    method: 'GET',
    path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'MicrosoftIntuneConnector Viewset',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .output(MicrosoftIntuneConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsMicrosoftIntuneConnectorsConnectorUuid = os
  .route({
    method: 'PUT',
    path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'MicrosoftIntuneConnector Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointsMicrosoftIntuneConnectorsConnectorUuid = os
  .route({
    method: 'DELETE',
    path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'MicrosoftIntuneConnector Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsMicrosoftIntuneConnectorsConnectorUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'MicrosoftIntuneConnector Viewset',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsMicrosoftIntuneConnectorsConnectorUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/used_by/',
    tags: ['endpoints'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ connector_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
