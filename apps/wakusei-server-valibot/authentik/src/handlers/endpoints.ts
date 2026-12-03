import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      enabled: v.optional(v.boolean()),
      snapshot_expiry: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      auth_session_duration: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      auth_terminate_session_on_expiry: v.optional(v.boolean()),
      refresh_interval: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      authorization_flow: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      nss_uid_offset: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      nss_gid_offset: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      challenge_key: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      challenge_idle_timeout: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      challenge_trigger_check_in: v.optional(v.boolean()),
      jwt_federation_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      enabled: v.optional(v.boolean()),
      snapshot_expiry: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      auth_session_duration: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      auth_terminate_session_on_expiry: v.optional(v.boolean()),
      refresh_interval: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      authorization_flow: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      nss_uid_offset: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      nss_gid_offset: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      challenge_key: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      challenge_idle_timeout: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      challenge_trigger_check_in: v.optional(v.boolean()),
      jwt_federation_providers: v.optional(v.array(v.pipe(v.number(), v.integer()))),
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
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      platform: DeviceFactsOSFamilySchema,
      enrollment_token: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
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
  .input(v.object({ device: v.string() }))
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
  .input(v.object({ login_hint: v.optional(v.string()) }))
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
    v.object({
      connector: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      token_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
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
  .input(
    v.object({
      token_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      token_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      device_group: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      connector: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      expiring: v.optional(v.boolean()),
      expires: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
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
  .input(
    v.object({
      token_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      token_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      device_group: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      connector: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      expiring: v.optional(v.boolean()),
      expires: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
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
  .input(
    v.object({
      token_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsAgentsEnrollmentTokensTokenUuidViewKey = os
  .route({
    method: 'GET',
    path: '/endpoints/agents/enrollment_tokens/{token_uuid}/view_key/',
    tags: ['endpoints'],
    description: 'Return token key and log access',
  })
  .input(
    v.object({
      token_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      apple_enclave_key_id: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      user: v.optional(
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      user: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The user that this device belongs to.'),
      ),
      apple_secure_enclave_key: v.pipe(v.string(), v.minCodePoints(1)),
      apple_enclave_key_id: v.pipe(v.string(), v.minCodePoints(1)),
      device_type: v.pipe(v.string(), v.minCodePoints(1)),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      user: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The user that this device belongs to.'),
        ),
      ),
      apple_secure_enclave_key: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      apple_enclave_key_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      device_type: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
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
    v.object({
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsConnectorsConnectorUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/endpoints/connectors/{connector_uuid}/used_by/',
    tags: ['endpoints'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsConnectorsTypes = os
  .route({
    method: 'GET',
    path: '/endpoints/connectors/types/',
    tags: ['endpoints'],
    description: 'Get all creatable types',
  })
  .output(v.array(TypeCreateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDeviceAccessGroups = os
  .route({
    method: 'GET',
    path: '/endpoints/device_access_groups/',
    tags: ['endpoints'],
    description: 'DeviceAccessGroup Viewset',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pbm_uuid: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      attributes: v.optional(v.record(v.string(), v.any())),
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
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsDeviceAccessGroupsPbmUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/device_access_groups/{pbm_uuid}/',
    tags: ['endpoints'],
    description: 'DeviceAccessGroup Viewset',
  })
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      attributes: v.optional(v.record(v.string(), v.any())),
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
  .input(
    v.object({
      pbm_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsDeviceBindings = os
  .route({
    method: 'GET',
    path: '/endpoints/device_bindings/',
    tags: ['endpoints'],
    description: 'PolicyBinding Viewset',
  })
  .input(
    v.object({
      enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      policy: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      policy__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      search: v.optional(v.string()),
      target: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      target_in: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      timeout: v.optional(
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
  .input(
    v.object({
      policy_binding_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      policy_binding_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      policy: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      user: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      target: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      negate: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Negates the outcome of the policy. Messages are unaffected.'),
        ),
      ),
      enabled: v.optional(v.boolean()),
      dry_run: v.optional(
        v.pipe(v.boolean(), v.description('Execute the policy but ignore its result.')),
      ),
      order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      timeout: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description('Timeout after which Policy execution is terminated.'),
        ),
      ),
      failure_result: v.optional(
        v.pipe(v.boolean(), v.description('Result if the Policy execution fails.')),
      ),
      is_primary: v.optional(v.boolean()),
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
  .input(
    v.object({
      policy_binding_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsDeviceBindingsPolicyBindingUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/device_bindings/{policy_binding_uuid}/',
    tags: ['endpoints'],
    description: 'PolicyBinding Viewset',
  })
  .input(
    v.object({
      policy_binding_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      policy: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      group: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      user: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      target: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      negate: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Negates the outcome of the policy. Messages are unaffected.'),
        ),
      ),
      enabled: v.optional(v.boolean()),
      dry_run: v.optional(
        v.pipe(v.boolean(), v.description('Execute the policy but ignore its result.')),
      ),
      order: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      timeout: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description('Timeout after which Policy execution is terminated.'),
        ),
      ),
      failure_result: v.optional(
        v.pipe(v.boolean(), v.description('Result if the Policy execution fails.')),
      ),
      is_primary: v.optional(v.boolean()),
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
  .input(
    v.object({
      policy_binding_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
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
    v.object({
      identifier: v.optional(v.string()),
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      device_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      device_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      access_group: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      access_group_obj: v.optional(DeviceAccessGroupRequestSchema),
      expiring: v.optional(v.boolean()),
      expires: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      attributes: v.optional(v.record(v.string(), v.any())),
      rac: v.nullable(RACConnectionOverrideRequestSchema),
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
  .input(
    v.object({
      device_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      device_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      access_group: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      access_group_obj: v.optional(DeviceAccessGroupRequestSchema),
      expiring: v.optional(v.boolean()),
      expires: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      attributes: v.optional(v.record(v.string(), v.any())),
      rac: v.optional(v.nullable(RACConnectionOverrideRequestSchema)),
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
  .input(
    v.object({
      device_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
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
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      enabled: v.optional(v.boolean()),
      url: v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(200)),
      token: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      headers_mapping: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
          ),
        ),
      ),
      map_users: v.optional(v.boolean()),
      map_teams_access_group: v.optional(v.boolean()),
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsFleetConnectorsConnectorUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/fleet/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'FleetConnector Viewset',
  })
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      enabled: v.optional(v.boolean()),
      url: v.optional(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(200))),
      token: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      headers_mapping: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
          ),
        ),
      ),
      map_users: v.optional(v.boolean()),
      map_teams_access_group: v.optional(v.boolean()),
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsGoogleChromeConnectors = os
  .route({
    method: 'GET',
    path: '/endpoints/google_chrome/connectors/',
    tags: ['endpoints'],
    description: 'GoogleChromeConnector Viewset',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      enabled: v.optional(v.boolean()),
      credentials: v.record(v.string(), v.any()),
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsGoogleChromeConnectorsConnectorUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/google_chrome/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'GoogleChromeConnector Viewset',
  })
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      enabled: v.optional(v.boolean()),
      credentials: v.optional(v.record(v.string(), v.any())),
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsMicrosoftIntuneConnectors = os
  .route({
    method: 'GET',
    path: '/endpoints/microsoft_intune/connectors/',
    tags: ['endpoints'],
    description: 'MicrosoftIntuneConnector Viewset',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      enabled: v.optional(v.boolean()),
      client_id: v.pipe(v.string(), v.minCodePoints(1)),
      client_secret: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ writeOnly: true }),
      ),
      tenant_id: v.pipe(v.string(), v.minCodePoints(1)),
      certificate_authorities: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
          ),
        ),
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEndpointsMicrosoftIntuneConnectorsConnectorUuid = os
  .route({
    method: 'PATCH',
    path: '/endpoints/microsoft_intune/connectors/{connector_uuid}/',
    tags: ['endpoints'],
    description: 'MicrosoftIntuneConnector Viewset',
  })
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      enabled: v.optional(v.boolean()),
      client_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      client_secret: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ writeOnly: true })),
      ),
      tenant_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      certificate_authorities: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
          ),
        ),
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
  .input(
    v.object({
      connector_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
