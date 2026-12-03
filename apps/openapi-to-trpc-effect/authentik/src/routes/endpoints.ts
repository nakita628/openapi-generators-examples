import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAgentConnectorListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectors: t.procedure
    .input(Schema.toStandardSchemaV1(AgentConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(AgentConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsAgentsConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          snapshot_expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          auth_session_duration: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          auth_terminate_session_on_expiry: Schema.optionalKey(Schema.Boolean),
          refresh_interval: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          authorization_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          nss_uid_offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          nss_gid_offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          challenge_key: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          challenge_idle_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          challenge_trigger_check_in: Schema.optionalKey(Schema.Boolean),
          jwt_federation_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsAgentsConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsAgentsConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          snapshot_expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          auth_session_duration: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          auth_terminate_session_on_expiry: Schema.optionalKey(Schema.Boolean),
          refresh_interval: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          authorization_flow: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())),
          ),
          nss_uid_offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          nss_gid_offset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          challenge_key: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          challenge_idle_timeout: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          challenge_trigger_check_in: Schema.optionalKey(Schema.Boolean),
          jwt_federation_providers: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectorsConnectorUuidMdmConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_uuid: Schema.String.check(Schema.isUUID()),
          platform: DeviceFactsOSFamilySchema,
          enrollment_token: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MDMConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsConnectorsConnectorUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsConnectorsAgentConfig: t.procedure
    .output(Schema.toStandardSchemaV1(AgentConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectorsAuthFed: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ device: Schema.String })))
    .output(Schema.toStandardSchemaV1(AgentTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectorsAuthIa: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ login_hint: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(AgentAuthenticationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectorsCheckIn: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceFactsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsConnectorsEnroll: t.procedure
    .input(Schema.toStandardSchemaV1(EnrollRequestSchema))
    .output(Schema.toStandardSchemaV1(AgentTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsEnrollmentTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          token_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedEnrollmentTokenListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsEnrollmentTokens: t.procedure
    .input(Schema.toStandardSchemaV1(EnrollmentTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(EnrollmentTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsEnrollmentTokensTokenUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnrollmentTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsAgentsEnrollmentTokensTokenUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_uuid: Schema.String.check(Schema.isUUID()),
          device_group: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          connector: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          expiring: Schema.optionalKey(Schema.Boolean),
          expires: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnrollmentTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsAgentsEnrollmentTokensTokenUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsAgentsEnrollmentTokensTokenUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_uuid: Schema.String.check(Schema.isUUID()),
          device_group: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          connector: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          expiring: Schema.optionalKey(Schema.Boolean),
          expires: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnrollmentTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsEnrollmentTokensTokenUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsEnrollmentTokensTokenUuidViewKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ token_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsPssoIse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apple_enclave_key_id: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAppleIndependentSecureEnclaveListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsPssoIse: t.procedure
    .input(Schema.toStandardSchemaV1(AppleIndependentSecureEnclaveRequestSchema))
    .output(Schema.toStandardSchemaV1(AppleIndependentSecureEnclaveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsPssoIseUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(AppleIndependentSecureEnclaveSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsAgentsPssoIseUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID()),
          user: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The user that this device belongs to.',
          }),
          apple_secure_enclave_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          apple_enclave_key_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          device_type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppleIndependentSecureEnclaveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsAgentsPssoIseUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsAgentsPssoIseUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.String.check(Schema.isUUID()),
          user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The user that this device belongs to.',
            }),
          ),
          apple_secure_enclave_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          apple_enclave_key_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          device_type: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppleIndependentSecureEnclaveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsPssoIseUuidUsedBy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsAgentsPssoRegisterDevice: t.procedure
    .output(Schema.toStandardSchemaV1(AgentPSSODeviceStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsAgentsPssoRegisterDevice: t.procedure
    .input(Schema.toStandardSchemaV1(AgentPSSODeviceRegistrationRequestSchema))
    .output(Schema.toStandardSchemaV1(AgentPSSODeviceRegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsAgentsPssoRegisterDevice: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEndpointsAgentsPssoRegisterUser: t.procedure
    .input(Schema.toStandardSchemaV1(AgentPSSOUserRegistrationRequestSchema))
    .output(Schema.toStandardSchemaV1(UserSelfSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedConnectorListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsConnectorsConnectorUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsConnectorsTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TypeCreateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceAccessGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedDeviceAccessGroupListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsDeviceAccessGroups: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceAccessGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DeviceAccessGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceAccessGroupsPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(DeviceAccessGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsDeviceAccessGroupsPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pbm_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceAccessGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsDeviceAccessGroupsPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsDeviceAccessGroupsPbmUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pbm_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceAccessGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceAccessGroupsPbmUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pbm_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceBindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          policy: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          policy__isnull: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
          target: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          target_in: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedDeviceUserBindingListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsDeviceBindings: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceUserBindingRequestSchema))
    .output(Schema.toStandardSchemaV1(DeviceUserBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceBindingsPolicyBindingUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_binding_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceUserBindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsDeviceBindingsPolicyBindingUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_binding_uuid: Schema.String.check(Schema.isUUID()),
          policy: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          group: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          user: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          target: Schema.String.check(Schema.isUUID()),
          negate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Negates the outcome of the policy. Messages are unaffected.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          dry_run: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Execute the policy but ignore its result.' }),
          ),
          order: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-2147483648),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          timeout: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'Timeout after which Policy execution is terminated.' }),
          ),
          failure_result: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Result if the Policy execution fails.' }),
          ),
          is_primary: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceUserBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsDeviceBindingsPolicyBindingUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_binding_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsDeviceBindingsPolicyBindingUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_binding_uuid: Schema.String.check(Schema.isUUID()),
          policy: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          group: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          user: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          target: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          negate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Negates the outcome of the policy. Messages are unaffected.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          dry_run: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Execute the policy but ignore its result.' }),
          ),
          order: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          timeout: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2147483647),
            ).annotate({ description: 'Timeout after which Policy execution is terminated.' }),
          ),
          failure_result: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Result if the Policy execution fails.' }),
          ),
          is_primary: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceUserBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDeviceBindingsPolicyBindingUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policy_binding_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedEndpointDeviceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsDevices: t.procedure
    .input(Schema.toStandardSchemaV1(EndpointDeviceRequestSchema))
    .output(Schema.toStandardSchemaV1(EndpointDeviceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDevicesDeviceUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ device_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointDeviceDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsDevicesDeviceUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          access_group: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          access_group_obj: Schema.optionalKey(DeviceAccessGroupRequestSchema),
          expiring: Schema.optionalKey(Schema.Boolean),
          expires: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          rac: Schema.NullOr(RACConnectionOverrideRequestSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointDeviceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsDevicesDeviceUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ device_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsDevicesDeviceUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          access_group: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          access_group_obj: Schema.optionalKey(DeviceAccessGroupRequestSchema),
          expiring: Schema.optionalKey(Schema.Boolean),
          expires: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          rac: Schema.optionalKey(Schema.NullOr(RACConnectionOverrideRequestSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointDeviceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDevicesDeviceUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ device_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsDevicesSummary: t.procedure
    .output(Schema.toStandardSchemaV1(DeviceSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsFleetConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedFleetConnectorListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsFleetConnectors: t.procedure
    .input(Schema.toStandardSchemaV1(FleetConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(FleetConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsFleetConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FleetConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsFleetConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ),
          token: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
          headers_mapping: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
            }),
          ),
          map_users: Schema.optionalKey(Schema.Boolean),
          map_teams_access_group: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FleetConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsFleetConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsFleetConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ writeOnly: true }),
          ),
          headers_mapping: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
            }),
          ),
          map_users: Schema.optionalKey(Schema.Boolean),
          map_teams_access_group: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FleetConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsFleetConnectorsConnectorUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsGoogleChromeConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedGoogleChromeConnectorListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsGoogleChromeConnectors: t.procedure
    .input(Schema.toStandardSchemaV1(GoogleChromeConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(GoogleChromeConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsGoogleChromeConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleChromeConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsGoogleChromeConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          credentials: Schema.Record(Schema.String, Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleChromeConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsGoogleChromeConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsGoogleChromeConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          credentials: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleChromeConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsGoogleChromeConnectorsConnectorUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsMicrosoftIntuneConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedMicrosoftIntuneConnectorListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsMicrosoftIntuneConnectors: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftIntuneConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftIntuneConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsMicrosoftIntuneConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftIntuneConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsMicrosoftIntuneConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          client_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          client_secret: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ writeOnly: true }),
          tenant_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          certificate_authorities: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftIntuneConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsMicrosoftIntuneConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEndpointsMicrosoftIntuneConnectorsConnectorUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          client_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ writeOnly: true }),
          ),
          tenant_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          certificate_authorities: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftIntuneConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsMicrosoftIntuneConnectorsConnectorUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
