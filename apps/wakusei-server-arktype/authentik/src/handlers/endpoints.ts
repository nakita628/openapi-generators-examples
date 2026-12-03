import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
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
  .input(type({ connector_uuid: type('string.uuid') }))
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
    type({
      connector_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'enabled?': type('boolean'),
      'snapshot_expiry?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'auth_session_duration?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'auth_terminate_session_on_expiry?': type('boolean'),
      'refresh_interval?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authorization_flow?': type('string.uuid | null'),
      'nss_uid_offset?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'nss_gid_offset?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'challenge_key?': type('string.uuid | null'),
      'challenge_idle_timeout?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'challenge_trigger_check_in?': type('boolean'),
      'jwt_federation_providers?': type('number.integer[]'),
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
  .input(type({ connector_uuid: type('string.uuid') }))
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
    type({
      connector_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'enabled?': type('boolean'),
      'snapshot_expiry?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'auth_session_duration?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'auth_terminate_session_on_expiry?': type('boolean'),
      'refresh_interval?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'authorization_flow?': type('string.uuid | null'),
      'nss_uid_offset?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'nss_gid_offset?': type('number.integer >= 0 & number.integer <= 2147483647'),
      'challenge_key?': type('string.uuid | null'),
      'challenge_idle_timeout?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'challenge_trigger_check_in?': type('boolean'),
      'jwt_federation_providers?': type('number.integer[]'),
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
    type({
      connector_uuid: type('string.uuid'),
      platform: DeviceFactsOSFamilySchema,
      enrollment_token: type('string.uuid'),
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
  .input(type({ connector_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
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
  .input(type({ device: type('string') }))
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
  .input(type({ 'login_hint?': type('string') }))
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
    type({
      'connector?': type('string.uuid'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'token_uuid?': type('string.uuid'),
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
  .input(type({ token_uuid: type('string.uuid') }))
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
    type({
      token_uuid: type('string.uuid'),
      'device_group?': type('string.uuid | null'),
      connector: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expiring?': type('boolean'),
      'expires?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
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
  .input(type({ token_uuid: type('string.uuid') }))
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
    type({
      token_uuid: type('string.uuid'),
      'device_group?': type('string.uuid | null'),
      'connector?': type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'expiring?': type('boolean'),
      'expires?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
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
  .input(type({ token_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsAgentsEnrollmentTokensTokenUuidViewKey = os
  .route({
    method: 'GET',
    path: '/endpoints/agents/enrollment_tokens/{token_uuid}/view_key/',
    tags: ['endpoints'],
    description: 'Return token key and log access',
  })
  .input(type({ token_uuid: type('string.uuid') }))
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
    type({
      'apple_enclave_key_id?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'user?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ uuid: type('string.uuid') }))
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
    type({
      uuid: type('string.uuid'),
      user: type('number.integer').describe('The user that this device belongs to.'),
      apple_secure_enclave_key: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      apple_enclave_key_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      device_type: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ uuid: type('string.uuid') }))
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
    type({
      uuid: type('string.uuid'),
      'user?': type('number.integer').describe('The user that this device belongs to.'),
      'apple_secure_enclave_key?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'apple_enclave_key_id?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'device_type?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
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
  .input(type({ uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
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
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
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
  .input(type({ connector_uuid: type('string.uuid') }))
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
  .input(type({ connector_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsConnectorsConnectorUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/endpoints/connectors/{connector_uuid}/used_by/',
    tags: ['endpoints'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ connector_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsConnectorsTypes = os
  .route({
    method: 'GET',
    path: '/endpoints/connectors/types/',
    tags: ['endpoints'],
    description: 'Get all creatable types',
  })
  .output(type(TypeCreateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDeviceAccessGroups = os
  .route({
    method: 'GET',
    path: '/endpoints/device_access_groups/',
    tags: ['endpoints'],
    description: 'DeviceAccessGroup Viewset',
  })
  .input(
    type({
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pbm_uuid?': type('string.uuid'),
      'search?': type('string'),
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
  .input(type({ pbm_uuid: type('string.uuid') }))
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
    type({
      pbm_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'attributes?': type({ '[string]': 'unknown' }),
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
  .input(type({ pbm_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsDeviceAccessGroupsPbmUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/device_access_groups/{pbm_uuid}/',
    tags: ['endpoints'],
    description: 'DeviceAccessGroup Viewset',
  })
  .input(
    type({
      pbm_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'attributes?': type({ '[string]': 'unknown' }),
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
  .input(type({ pbm_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDeviceBindings = os
  .route({
    method: 'GET',
    path: '/endpoints/device_bindings/',
    tags: ['endpoints'],
    description: 'PolicyBinding Viewset',
  })
  .input(
    type({
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'policy?': type('string.uuid'),
      'policy__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search?': type('string'),
      'target?': type('string.uuid'),
      'target_in?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ policy_binding_uuid: type('string.uuid') }))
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
    type({
      policy_binding_uuid: type('string.uuid'),
      'policy?': type('string.uuid | null'),
      'group?': type('string.uuid | null'),
      'user?': type('number.integer | null'),
      target: type('string.uuid'),
      'negate?': type('boolean').describe(
        'Negates the outcome of the policy. Messages are unaffected.',
      ),
      'enabled?': type('boolean'),
      'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
      order: type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'Timeout after which Policy execution is terminated.',
      ),
      'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
      'is_primary?': type('boolean'),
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
  .input(type({ policy_binding_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsDeviceBindingsPolicyBindingUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/device_bindings/{policy_binding_uuid}/',
    tags: ['endpoints'],
    description: 'PolicyBinding Viewset',
  })
  .input(
    type({
      policy_binding_uuid: type('string.uuid'),
      'policy?': type('string.uuid | null'),
      'group?': type('string.uuid | null'),
      'user?': type('number.integer | null'),
      'target?': type('string.uuid'),
      'negate?': type('boolean').describe(
        'Negates the outcome of the policy. Messages are unaffected.',
      ),
      'enabled?': type('boolean'),
      'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
      'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
        'Timeout after which Policy execution is terminated.',
      ),
      'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
      'is_primary?': type('boolean'),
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
  .input(type({ policy_binding_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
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
    type({
      'identifier?': type('string'),
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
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
  .input(type({ device_uuid: type('string.uuid') }))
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
    type({
      device_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'access_group?': type('string.uuid | null'),
      'access_group_obj?': DeviceAccessGroupRequestSchema,
      'expiring?': type('boolean'),
      'expires?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'attributes?': type({ '[string]': 'unknown' }),
      rac: type(RACConnectionOverrideRequestSchema).or('null'),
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
  .input(type({ device_uuid: type('string.uuid') }))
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
    type({
      device_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'access_group?': type('string.uuid | null'),
      'access_group_obj?': DeviceAccessGroupRequestSchema,
      'expiring?': type('boolean'),
      'expires?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'attributes?': type({ '[string]': 'unknown' }),
      'rac?': type(RACConnectionOverrideRequestSchema).or('null'),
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
  .input(type({ device_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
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
    type({
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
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
  .input(type({ connector_uuid: type('string.uuid') }))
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
    type({
      connector_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'enabled?': type('boolean'),
      url: type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      token: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'headers_mapping?': type('string.uuid | null').describe(
        'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
      ),
      'map_users?': type('boolean'),
      'map_teams_access_group?': type('boolean'),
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
  .input(type({ connector_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsFleetConnectorsConnectorUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/fleet/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'FleetConnector Viewset',
  })
  .input(
    type({
      connector_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'enabled?': type('boolean'),
      'url?': type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      'token?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'headers_mapping?': type('string.uuid | null').describe(
        'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
      ),
      'map_users?': type('boolean'),
      'map_teams_access_group?': type('boolean'),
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
  .input(type({ connector_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsGoogleChromeConnectors = os
  .route({
    method: 'GET',
    path: '/endpoints/google_chrome/connectors/',
    tags: ['endpoints'],
    description: 'GoogleChromeConnector Viewset',
  })
  .input(
    type({
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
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
  .input(type({ connector_uuid: type('string.uuid') }))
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
    type({
      connector_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'enabled?': type('boolean'),
      credentials: type({ '[string]': 'unknown' }),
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
  .input(type({ connector_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsGoogleChromeConnectorsConnectorUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/google_chrome/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'GoogleChromeConnector Viewset',
  })
  .input(
    type({
      connector_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'enabled?': type('boolean'),
      'credentials?': type({ '[string]': 'unknown' }),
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
  .input(type({ connector_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsMicrosoftIntuneConnectors = os
  .route({
    method: 'GET',
    path: '/endpoints/microsoft_intune/connectors/',
    tags: ['endpoints'],
    description: 'MicrosoftIntuneConnector Viewset',
  })
  .input(
    type({
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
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
  .input(type({ connector_uuid: type('string.uuid') }))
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
    type({
      connector_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'enabled?': type('boolean'),
      client_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      client_secret: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      tenant_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'certificate_authorities?': type('string.uuid[]').describe(
        'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
      ),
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
  .input(type({ connector_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsMicrosoftIntuneConnectorsConnectorUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'MicrosoftIntuneConnector Viewset',
  })
  .input(
    type({
      connector_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'enabled?': type('boolean'),
      'client_id?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'client_secret?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'tenant_id?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'certificate_authorities?': type('string.uuid[]').describe(
        'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
      ),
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
  .input(type({ connector_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
