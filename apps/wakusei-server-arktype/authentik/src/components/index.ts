import { type } from 'arktype'

export const ThemedUrlsSchema = type({
  'light?': 'string | null',
  'dark?': 'string | null',
}).describe('Themed URLs - maps theme names to URLs for light and dark themes')

export type ThemedUrlsSchema = typeof ThemedUrlsSchema.infer

export const ContextualFlowInfoLayoutEnumSchema = type(
  "'stacked' | 'content_left' | 'content_right' | 'sidebar_left' | 'sidebar_right' | 'sidebar_left_frame_background' | 'sidebar_right_frame_background'",
)

export type ContextualFlowInfoLayoutEnumSchema = typeof ContextualFlowInfoLayoutEnumSchema.infer

export const FlowMessageLevelEnumSchema = type("'debug' | 'info' | 'success' | 'warning' | 'error'")

export type FlowMessageLevelEnumSchema = typeof FlowMessageLevelEnumSchema.infer

export const FlowMessageSchema = type({
  level: FlowMessageLevelEnumSchema,
  message: 'string',
}).describe('Serializer for a django.contrib.messages message')

export type FlowMessageSchema = typeof FlowMessageSchema.infer

export const ContextualFlowInfoSchema = type({
  'title?': 'string',
  'background?': 'string',
  'background_themed_urls?': type(ThemedUrlsSchema).or('null'),
  cancel_url: 'string',
  layout: ContextualFlowInfoLayoutEnumSchema,
  'messages?': type(FlowMessageSchema).array(),
  'continuous_login_hold?': 'boolean',
}).describe('Contextual flow information for a challenge')

export type ContextualFlowInfoSchema = typeof ContextualFlowInfoSchema.infer

export const ErrorDetailSchema = type({ string: 'string', code: 'string' }).describe(
  "Serializer for rest_framework's error messages",
)

export type ErrorDetailSchema = typeof ErrorDetailSchema.infer

export const AccessDeniedChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  'error_message?': 'string',
}).describe("Challenge when a flow's active stage calls `stage_invalid()`.")

export type AccessDeniedChallengeSchema = typeof AccessDeniedChallengeSchema.infer

export const FlowDesignationEnumSchema = type(
  "'authentication' | 'authorization' | 'invalidation' | 'enrollment' | 'unenrollment' | 'recovery' | 'stage_configuration'",
)

export type FlowDesignationEnumSchema = typeof FlowDesignationEnumSchema.infer

export const PolicyEngineModeSchema = type("'all' | 'any'")

export type PolicyEngineModeSchema = typeof PolicyEngineModeSchema.infer

export const FlowLayoutEnumSchema = type(
  "'stacked' | 'content_left' | 'content_right' | 'sidebar_left' | 'sidebar_right' | 'sidebar_left_frame_background' | 'sidebar_right_frame_background'",
)

export type FlowLayoutEnumSchema = typeof FlowLayoutEnumSchema.infer

export const DeniedActionEnumSchema = type("'message_continue' | 'message' | 'continue'")

export type DeniedActionEnumSchema = typeof DeniedActionEnumSchema.infer

export const FlowSetSchema = type({
  pk: 'string.uuid',
  policybindingmodel_ptr_id: 'string.uuid',
  name: 'string',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Visible in the URL.'),
  title: type('string').describe('Shown as the Title in Flow pages.'),
  designation: FlowDesignationEnumSchema.describe(
    'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
  ),
  background_url: type('string').describe('Get the URL to the background image'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'compatibility_mode?': type('boolean').describe(
    'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
  ),
  export_url: type('string').describe('Get export URL for flow'),
  'layout?': FlowLayoutEnumSchema,
  'denied_action?': DeniedActionEnumSchema.describe(
    'Configure what should happen when a flow denies access to a user.',
  ),
}).describe('Stripped down flow serializer')

export type FlowSetSchema = typeof FlowSetSchema.infer

export const AccountLockdownStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'deactivate_user?': type('boolean').describe(
    'Deactivate the user account (set is_active to False)',
  ),
  'set_unusable_password?': type('boolean').describe('Set an unusable password for the user'),
  'delete_sessions?': type('boolean').describe('Delete all active sessions for the user'),
  'revoke_tokens?': type('boolean').describe(
    'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
  ),
  'self_service_completion_flow?': type('string.uuid | null').describe(
    "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
  ),
}).describe('AccountLockdownStage Serializer')

export type AccountLockdownStageSchema = typeof AccountLockdownStageSchema.infer

export const AccountLockdownStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'deactivate_user?': type('boolean').describe(
    'Deactivate the user account (set is_active to False)',
  ),
  'set_unusable_password?': type('boolean').describe('Set an unusable password for the user'),
  'delete_sessions?': type('boolean').describe('Delete all active sessions for the user'),
  'revoke_tokens?': type('boolean').describe(
    'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
  ),
  'self_service_completion_flow?': type('string.uuid | null').describe(
    "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
  ),
}).describe('AccountLockdownStage Serializer')

export type AccountLockdownStageRequestSchema = typeof AccountLockdownStageRequestSchema.infer

export const ActivityBasisEnumSchema = type("'last_login' | 'successful_events'")

export type ActivityBasisEnumSchema = typeof ActivityBasisEnumSchema.infer

export const PartialUserSchema = type({
  pk: 'number.integer',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  name: type('string').describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
  uid: 'string',
}).describe('Partial User Serializer, does not include child relations.')

export type PartialUserSchema = typeof PartialUserSchema.infer

export const PolicyBehaviorEnumSchema = type("'mirror' | 'copy' | 'none'")

export type PolicyBehaviorEnumSchema = typeof PolicyBehaviorEnumSchema.infer

export const AgentSchema = type({
  pk: 'number.integer',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  name: type('string').describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
  uid: 'string',
  uuid: 'string.uuid',
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  parent: PartialUserSchema,
  policy_behavior: PolicyBehaviorEnumSchema,
  token_identifier: type('string | null').describe(
    "Identifier of the agent's API token, so its key can be retrieved/copied later.",
  ),
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type AgentSchema = typeof AgentSchema.infer

export const AgentAuthenticationResponseSchema = type({ url: 'string' }).describe(
  "Base serializer class which doesn't implement create/update methods",
)

export type AgentAuthenticationResponseSchema = typeof AgentAuthenticationResponseSchema.infer

export const ErrorReportingConfigSchema = type({
  enabled: 'boolean',
  sentry_dsn: 'string',
  environment: 'string',
  send_pii: 'boolean',
  traces_sample_rate: 'number',
}).describe('Config for error reporting')

export type ErrorReportingConfigSchema = typeof ErrorReportingConfigSchema.infer

export const CapabilitiesEnumSchema = type(
  "'can_save_media' | 'can_save_reports' | 'can_geo_ip' | 'can_asn' | 'can_impersonate' | 'can_debug' | 'is_enterprise' | 'can_request' | 'can_agent_self_service'",
)

export type CapabilitiesEnumSchema = typeof CapabilitiesEnumSchema.infer

export const ConfigSchema = type({
  error_reporting: ErrorReportingConfigSchema,
  capabilities: type(CapabilitiesEnumSchema).array(),
  cache_timeout: 'number.integer',
  cache_timeout_flows: 'number.integer',
  cache_timeout_policies: 'number.integer',
  cache_timeout_brands: 'number.integer',
  cache_timeout_system_settings: 'number.integer',
}).describe('Serialize authentik Config into DRF Object')

export type ConfigSchema = typeof ConfigSchema.infer

export const LicenseStatusEnumSchema = type(
  "'unlicensed' | 'valid' | 'expired' | 'expiry_soon' | 'limit_exceeded_admin' | 'limit_exceeded_user' | 'read_only'",
)

export type LicenseStatusEnumSchema = typeof LicenseStatusEnumSchema.infer

export const AgentConfigSchema = type({
  device_id: 'string',
  refresh_interval: 'number.integer',
  authorization_flow: 'string | null',
  jwks_auth: type({ '[string]': 'unknown' }),
  jwks_challenge: type(type({ '[string]': 'unknown' })).or('null'),
  nss_uid_offset: 'number.integer',
  nss_gid_offset: 'number.integer',
  auth_terminate_session_on_expiry: 'boolean',
  system_config: ConfigSchema,
  license_status: type(LicenseStatusEnumSchema).or('null'),
}).describe("Base serializer class which doesn't implement create/update methods")

export type AgentConfigSchema = typeof AgentConfigSchema.infer

export const AgentConnectorSchema = type({
  'connector_uuid?': 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'snapshot_expiry?': 'string',
  'auth_session_duration?': 'string',
  'auth_terminate_session_on_expiry?': 'boolean',
  'refresh_interval?': 'string',
  'authorization_flow?': 'string.uuid | null',
  'nss_uid_offset?': 'number.integer >= 0 & number.integer <= 2147483647',
  'nss_gid_offset?': 'number.integer >= 0 & number.integer <= 2147483647',
  'challenge_key?': 'string.uuid | null',
  'challenge_idle_timeout?': 'string',
  'challenge_trigger_check_in?': 'boolean',
  'jwt_federation_providers?': 'number.integer[]',
})

export type AgentConnectorSchema = typeof AgentConnectorSchema.infer

export const AgentConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'snapshot_expiry?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth_session_duration?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth_terminate_session_on_expiry?': 'boolean',
  'refresh_interval?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authorization_flow?': 'string.uuid | null',
  'nss_uid_offset?': 'number.integer >= 0 & number.integer <= 2147483647',
  'nss_gid_offset?': 'number.integer >= 0 & number.integer <= 2147483647',
  'challenge_key?': 'string.uuid | null',
  'challenge_idle_timeout?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'challenge_trigger_check_in?': 'boolean',
  'jwt_federation_providers?': 'number.integer[]',
})

export type AgentConnectorRequestSchema = typeof AgentConnectorRequestSchema.infer

export const AgentCreateRequestSchema = type({
  'parent?': 'number.integer | null',
  'label?': 'string',
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'policy_behavior?': PolicyBehaviorEnumSchema,
}).describe("Base serializer class which doesn't implement create/update methods")

export type AgentCreateRequestSchema = typeof AgentCreateRequestSchema.infer

export const AgentCreatedSchema = type({ agent: AgentSchema, token: 'string' }).describe(
  'Response returned once when an agent is created, carrying the one-time API token.',
)

export type AgentCreatedSchema = typeof AgentCreatedSchema.infer

export const AgentGrantRequestCreateRequestSchema = type({ pbms: 'string.uuid[]' }).describe(
  "Body for an agent requesting access for itself. Deliberately narrower than\n`GrantRequestCreateSerializer`: an agent may not pick its own expiry, which is\nderived from the granting rules and capped by the agent's own lifetime.",
)

export type AgentGrantRequestCreateRequestSchema = typeof AgentGrantRequestCreateRequestSchema.infer

export const RequestStatusSchema = type("'created' | 'approved' | 'denied' | 'revoked'")

export type RequestStatusSchema = typeof RequestStatusSchema.infer

export const ProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid | null').describe(
    'Flow used when authorizing this provider.',
  ),
  'invalidation_flow?': type('string.uuid | null').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('Provider Serializer')

export type ProviderSchema = typeof ProviderSchema.infer

export const ApplicationSchema = type({
  pk: 'string.uuid',
  pbm_uuid: 'string.uuid',
  name: type('string').describe("Application's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal application name, used in URLs.'),
  'provider?': 'number.integer | null',
  provider_obj: type(ProviderSchema).or('null'),
  'backchannel_providers?': 'number.integer[]',
  backchannel_providers_obj: type(ProviderSchema).array(),
  launch_url: type('string | null').describe(
    'Format the launch URL for the user given as `for_user` in the context, or else the\nrequesting user',
  ),
  'open_in_new_tab?': type('boolean').describe('Open launch URL in a new browser tab or window.'),
  'meta_launch_url?': 'string.url',
  'meta_icon?': 'string',
  meta_icon_url: type('string | null').describe('Get the URL to the App Icon image'),
  meta_icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  'meta_description?': 'string',
  'meta_publisher?': 'string',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'group?': 'string',
  'meta_hide?': type('boolean').describe(
    "Hide this application from the user's My applications page.",
  ),
}).describe('Application Serializer')

export type ApplicationSchema = typeof ApplicationSchema.infer

export const RequestableTargetSchema = type({
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  pbm_uuid: 'string',
  label: 'string',
  parent: type(ApplicationSchema).or('null'),
}).describe(
  'Generic representation of a single request target: whatever was actually\nrequested (an Application, an Application Entitlement, ...), always paired with the\nparent it belongs to, so the UI/audit trail has that context even when the\nrequest itself was scoped narrower than the whole app.',
)

export type RequestableTargetSchema = typeof RequestableTargetSchema.infer

export const GrantRequestSchema = type({
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_by: PartialUserSchema,
  'requester_data?': type({ '[string]': 'unknown' }),
  'fulfiller_data?': type({ '[string]': 'unknown' }),
  revoked_by: type(PartialUserSchema).or('null'),
  agent_owner: type(PartialUserSchema).or('null'),
  is_active: 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  status: RequestStatusSchema,
  targets: 'string.uuid[]',
  target_objs: type(RequestableTargetSchema).array(),
  'uuid?': 'string.uuid',
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type GrantRequestSchema = typeof GrantRequestSchema.infer

export const AgentGrantRequestCreatedSchema = type({
  grant_request: GrantRequestSchema,
  fulfill_url: 'string',
}).describe(
  "Response to an agent's access request: the request it created, plus the URL to hand to\nthe human it acts for. An agent has no browser, so it cannot run the approval itself --\n`fulfill_url` is what its owner opens to approve or deny.",
)

export type AgentGrantRequestCreatedSchema = typeof AgentGrantRequestCreatedSchema.infer

export const AgentPSSODeviceRegistrationRequestSchema = type({
  device_signing_key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  device_encryption_key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  sign_key_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  enc_key_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Register Apple device via Platform SSO')

export type AgentPSSODeviceRegistrationRequestSchema =
  typeof AgentPSSODeviceRegistrationRequestSchema.infer

export const AgentPSSODeviceRegistrationResponseSchema = type({
  client_id: 'string',
  issuer: 'string',
  token_endpoint: 'string',
  jwks_endpoint: 'string',
  audience: 'string',
  nonce_endpoint: 'string',
  authorization_endpoint: 'string',
}).describe('authentik settings for Platform SSO tokens')

export type AgentPSSODeviceRegistrationResponseSchema =
  typeof AgentPSSODeviceRegistrationResponseSchema.infer

export const AgentPSSODeviceStateUserSchema = type({
  username: 'string',
  enclave_key_id: 'string',
}).describe('A user currently registered for Platform SSO on this device')

export type AgentPSSODeviceStateUserSchema = typeof AgentPSSODeviceStateUserSchema.infer

export const AgentPSSODeviceStateSchema = type({
  device_registered: 'boolean',
  sign_key_id: 'string',
  enc_key_id: 'string',
  users: type(AgentPSSODeviceStateUserSchema).array(),
}).describe(
  "What authentik currently has stored for this device's Platform SSO\nregistration, so the client can detect drift and repair it",
)

export type AgentPSSODeviceStateSchema = typeof AgentPSSODeviceStateSchema.infer

export const AgentPSSOUserRegistrationRequestSchema = type({
  user_auth: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  user_secure_enclave_key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  enclave_key_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Register Apple device user via Platform SSO')

export type AgentPSSOUserRegistrationRequestSchema =
  typeof AgentPSSOUserRegistrationRequestSchema.infer

export const AgentRequestSchema = type({
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type AgentRequestSchema = typeof AgentRequestSchema.infer

export const AgentTokenResponseSchema = type({
  token: 'string',
  'expires_in?': 'number.integer',
}).describe("Base serializer class which doesn't implement create/update methods")

export type AgentTokenResponseSchema = typeof AgentTokenResponseSchema.infer

export const AlgEnumSchema = type(
  "'rsa' | 'ecdsa' | 'ed25519' | 'ed448' | 'mldsa44' | 'mldsa65' | 'mldsa87'",
)

export type AlgEnumSchema = typeof AlgEnumSchema.infer

export const AppSchema = type({ name: 'string', label: 'string' }).describe(
  'Serialize Application info',
)

export type AppSchema = typeof AppSchema.infer

export const AppEnumSchema = type.enumerated(
  'authentik.commands',
  'authentik.tasks',
  'authentik.admin',
  'authentik.api',
  'authentik.core',
  'authentik.crypto',
  'authentik.endpoints',
  'authentik.endpoints.connectors.agent',
  'authentik.enterprise',
  'authentik.events',
  'authentik.admin.files',
  'authentik.flows',
  'authentik.outposts',
  'authentik.policies.dummy',
  'authentik.policies.event_matcher',
  'authentik.policies.expiry',
  'authentik.policies.expression',
  'authentik.policies.geoip',
  'authentik.policies.password',
  'authentik.policies.reputation',
  'authentik.policies',
  'authentik.providers.ldap',
  'authentik.providers.oauth2',
  'authentik.providers.proxy',
  'authentik.providers.rac',
  'authentik.providers.radius',
  'authentik.providers.saml',
  'authentik.providers.scim',
  'authentik.rbac',
  'authentik.recovery',
  'authentik.sources.kerberos',
  'authentik.sources.ldap',
  'authentik.sources.oauth',
  'authentik.sources.plex',
  'authentik.sources.saml',
  'authentik.sources.scim',
  'authentik.sources.telegram',
  'authentik.stages.authenticator',
  'authentik.stages.authenticator_duo',
  'authentik.stages.authenticator_email',
  'authentik.stages.authenticator_sms',
  'authentik.stages.authenticator_static',
  'authentik.stages.authenticator_totp',
  'authentik.stages.authenticator_validate',
  'authentik.stages.authenticator_webauthn',
  'authentik.stages.captcha',
  'authentik.stages.consent',
  'authentik.stages.deny',
  'authentik.stages.dummy',
  'authentik.stages.email',
  'authentik.stages.identification',
  'authentik.stages.invitation',
  'authentik.stages.password',
  'authentik.stages.prompt',
  'authentik.stages.redirect',
  'authentik.stages.user_delete',
  'authentik.stages.user_login',
  'authentik.stages.user_logout',
  'authentik.stages.user_write',
  'authentik.tasks.schedules',
  'authentik.tenants',
  'authentik.brands',
  'authentik.blueprints',
  'authentik.enterprise.agents',
  'authentik.enterprise.audit',
  'authentik.enterprise.endpoints.connectors.agent',
  'authentik.enterprise.endpoints.connectors.fleet',
  'authentik.enterprise.endpoints.connectors.google_chrome',
  'authentik.enterprise.endpoints.connectors.microsoft_intune',
  'authentik.enterprise.lifecycle',
  'authentik.enterprise.policies.unique_password',
  'authentik.enterprise.providers.google_workspace',
  'authentik.enterprise.providers.microsoft_entra',
  'authentik.enterprise.providers.radius',
  'authentik.enterprise.providers.scim',
  'authentik.enterprise.providers.ssf',
  'authentik.enterprise.providers.ws_federation',
  'authentik.enterprise.reports',
  'authentik.enterprise.requests',
  'authentik.enterprise.stages.account_lockdown',
  'authentik.enterprise.stages.authenticator_endpoint_gdtc',
  'authentik.enterprise.stages.mtls',
  'authentik.enterprise.stages.source',
)

export type AppEnumSchema = typeof AppEnumSchema.infer

export const AppleChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Pseudo class for apple response')

export type AppleChallengeResponseRequestSchema = typeof AppleChallengeResponseRequestSchema.infer

export const AppleIndependentSecureEnclaveSchema = type({
  'uuid?': 'string.uuid',
  user: type('number.integer').describe('The user that this device belongs to.'),
  apple_secure_enclave_key: 'string',
  apple_enclave_key_id: 'string',
  device_type: 'string',
})

export type AppleIndependentSecureEnclaveSchema = typeof AppleIndependentSecureEnclaveSchema.infer

export const AppleIndependentSecureEnclaveRequestSchema = type({
  'uuid?': 'string.uuid',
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
})

export type AppleIndependentSecureEnclaveRequestSchema =
  typeof AppleIndependentSecureEnclaveRequestSchema.infer

export const AppleLoginChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  client_id: 'string',
  scope: 'string',
  redirect_uri: 'string',
  state: 'string',
}).describe('Special challenge for apple-native authentication flow, which happens on the client.')

export type AppleLoginChallengeSchema = typeof AppleLoginChallengeSchema.infer

export const ApplicationEntitlementSchema = type({
  pbm_uuid: 'string.uuid',
  name: 'string',
  app: 'string.uuid',
  app_name: type('string').describe("Application's display Name."),
  app_slug: type('string').describe('Internal application name, used in URLs.'),
  'attributes?': type({ '[string]': 'unknown' }),
}).describe('ApplicationEntitlement Serializer')

export type ApplicationEntitlementSchema = typeof ApplicationEntitlementSchema.infer

export const ApplicationEntitlementRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  app: 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
}).describe('ApplicationEntitlement Serializer')

export type ApplicationEntitlementRequestSchema = typeof ApplicationEntitlementRequestSchema.infer

export const ApplicationRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Application's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal application name, used in URLs.'),
  'provider?': 'number.integer | null',
  'backchannel_providers?': 'number.integer[]',
  'open_in_new_tab?': type('boolean').describe('Open launch URL in a new browser tab or window.'),
  'meta_launch_url?': 'string.url',
  'meta_icon?': 'string',
  'meta_description?': 'string',
  'meta_publisher?': 'string',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'group?': 'string',
  'meta_hide?': type('boolean').describe(
    "Hide this application from the user's My applications page.",
  ),
}).describe('Application Serializer')

export type ApplicationRequestSchema = typeof ApplicationRequestSchema.infer

export const AuthTypeEnumSchema = type("'basic' | 'bearer'")

export type AuthTypeEnumSchema = typeof AuthTypeEnumSchema.infer

export const AuthenticatedSessionSchema = type({
  'uuid?': 'string.uuid',
  current: type('boolean').describe('Check if session is currently active session'),
  user_agent: type({
    device: type({ brand: 'string | null', family: 'string', model: 'string | null' }).describe(
      'User agent device',
    ),
    os: type({
      family: 'string',
      major: 'string | null',
      minor: 'string | null',
      patch: 'string | null',
      patch_minor: 'string | null',
    }).describe('User agent os'),
    user_agent: type({
      family: 'string',
      major: 'string',
      minor: 'string',
      patch: 'string',
    }).describe('User agent browser'),
    string: 'string',
  }).describe('Get parsed user agent'),
  geo_ip: type(
    type({
      continent: 'string | null',
      country: 'string | null',
      lat: 'number | null',
      long: 'number | null',
      city: 'string',
    }),
  )
    .or('null')
    .describe('Get GeoIP Data'),
  asn: type(
    type({ asn: 'number.integer | null', as_org: 'string | null', network: 'string | null' }),
  )
    .or('null')
    .describe('Get ASN Data'),
  user: 'number.integer',
  last_ip: 'string',
  last_user_agent: 'string',
  last_used: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  expires: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('AuthenticatedSession Serializer')

export type AuthenticatedSessionSchema = typeof AuthenticatedSessionSchema.infer

export const AuthenticationEnumSchema = type(
  "'none' | 'require_authenticated' | 'require_unauthenticated' | 'require_superuser' | 'require_redirect' | 'require_outpost' | 'require_token'",
)

export type AuthenticationEnumSchema = typeof AuthenticationEnumSchema.infer

export const AuthenticatorAttachmentEnumSchema = type("'platform' | 'cross-platform'")

export type AuthenticatorAttachmentEnumSchema = typeof AuthenticatorAttachmentEnumSchema.infer

export const AuthenticatorDuoChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  activation_barcode: 'string',
  activation_code: 'string',
  stage_uuid: 'string',
}).describe('Duo Challenge')

export type AuthenticatorDuoChallengeSchema = typeof AuthenticatorDuoChallengeSchema.infer

export const AuthenticatorDuoChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Pseudo class for duo response')

export type AuthenticatorDuoChallengeResponseRequestSchema =
  typeof AuthenticatorDuoChallengeResponseRequestSchema.infer

export const AuthenticatorDuoStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  client_id: 'string',
  api_hostname: 'string',
  'admin_integration_key?': 'string',
}).describe('AuthenticatorDuoStage Serializer')

export type AuthenticatorDuoStageSchema = typeof AuthenticatorDuoStageSchema.infer

export const AuthenticatorDuoStageDeviceImportResponseSchema = type({
  count: 'number.integer',
  error: 'string',
})

export type AuthenticatorDuoStageDeviceImportResponseSchema =
  typeof AuthenticatorDuoStageDeviceImportResponseSchema.infer

export const AuthenticatorDuoStageManualDeviceImportRequestSchema = type({
  duo_user_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type AuthenticatorDuoStageManualDeviceImportRequestSchema =
  typeof AuthenticatorDuoStageManualDeviceImportRequestSchema.infer

export const AuthenticatorDuoStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  client_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  client_secret: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  api_hostname: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'admin_integration_key?': 'string',
  'admin_secret_key?': 'string',
}).describe('AuthenticatorDuoStage Serializer')

export type AuthenticatorDuoStageRequestSchema = typeof AuthenticatorDuoStageRequestSchema.infer

export const AuthenticatorEmailChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  'email?': 'string | null',
  'email_required?': 'boolean',
}).describe('Authenticator Email Setup challenge')

export type AuthenticatorEmailChallengeSchema = typeof AuthenticatorEmailChallengeSchema.infer

export const AuthenticatorEmailChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'code?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'email?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Authenticator Email Challenge response, device is set by get_response_instance')

export type AuthenticatorEmailChallengeResponseRequestSchema =
  typeof AuthenticatorEmailChallengeResponseRequestSchema.infer

export const AuthenticatorEmailStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'use_global_settings?': type('boolean').describe(
    'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
  ),
  'host?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string',
  'use_tls?': 'boolean',
  'use_ssl?': 'boolean',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'from_address?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'subject?': 'string',
  'token_expiry?': type('string').describe(
    'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
  ),
  'template?': 'string',
}).describe('AuthenticatorEmailStage Serializer')

export type AuthenticatorEmailStageSchema = typeof AuthenticatorEmailStageSchema.infer

export const AuthenticatorEmailStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'use_global_settings?': type('boolean').describe(
    'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
  ),
  'host?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string',
  'password?': 'string',
  'use_tls?': 'boolean',
  'use_ssl?': 'boolean',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'from_address?': type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
  'subject?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'token_expiry?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
  'template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('AuthenticatorEmailStage Serializer')

export type AuthenticatorEmailStageRequestSchema = typeof AuthenticatorEmailStageRequestSchema.infer

export const AuthenticatorEndpointGDTCStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  credentials: type({ '[string]': 'unknown' }),
}).describe('AuthenticatorEndpointGDTCStage Serializer')

export type AuthenticatorEndpointGDTCStageSchema = typeof AuthenticatorEndpointGDTCStageSchema.infer

export const AuthenticatorEndpointGDTCStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  credentials: type({ '[string]': 'unknown' }),
}).describe('AuthenticatorEndpointGDTCStage Serializer')

export type AuthenticatorEndpointGDTCStageRequestSchema =
  typeof AuthenticatorEndpointGDTCStageRequestSchema.infer

export const AuthenticatorSMSChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  'phone_number_required?': 'boolean',
}).describe('SMS Setup challenge')

export type AuthenticatorSMSChallengeSchema = typeof AuthenticatorSMSChallengeSchema.infer

export const AuthenticatorSMSChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'code?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'phone_number?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('SMS Challenge response, device is set by get_response_instance')

export type AuthenticatorSMSChallengeResponseRequestSchema =
  typeof AuthenticatorSMSChallengeResponseRequestSchema.infer

export const ProviderEnumSchema = type("'twilio' | 'generic'")

export type ProviderEnumSchema = typeof ProviderEnumSchema.infer

export const AuthenticatorSMSStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  provider: ProviderEnumSchema,
  from_number: 'string',
  account_sid: 'string',
  'auth_type?': AuthTypeEnumSchema,
  'verify_only?': type('boolean').describe(
    'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
  ),
  'mapping?': type('string.uuid | null').describe(
    'Optionally modify the payload being sent to custom providers.',
  ),
}).describe('AuthenticatorSMSStage Serializer')

export type AuthenticatorSMSStageSchema = typeof AuthenticatorSMSStageSchema.infer

export const AuthenticatorSMSStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  provider: ProviderEnumSchema,
  from_number: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  account_sid: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  auth: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth_password?': 'string',
  'auth_type?': AuthTypeEnumSchema,
  'verify_only?': type('boolean').describe(
    'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
  ),
  'mapping?': type('string.uuid | null').describe(
    'Optionally modify the payload being sent to custom providers.',
  ),
}).describe('AuthenticatorSMSStage Serializer')

export type AuthenticatorSMSStageRequestSchema = typeof AuthenticatorSMSStageRequestSchema.infer

export const AuthenticatorStaticChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  codes: 'string[]',
}).describe('Static authenticator challenge')

export type AuthenticatorStaticChallengeSchema = typeof AuthenticatorStaticChallengeSchema.infer

export const AuthenticatorStaticChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Pseudo class for static response')

export type AuthenticatorStaticChallengeResponseRequestSchema =
  typeof AuthenticatorStaticChallengeResponseRequestSchema.infer

export const AuthenticatorStaticStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'token_count?': 'number.integer >= 0 & number.integer <= 2147483647',
  'token_length?': 'number.integer >= 0 & number.integer <= 100',
}).describe('AuthenticatorStaticStage Serializer')

export type AuthenticatorStaticStageSchema = typeof AuthenticatorStaticStageSchema.infer

export const AuthenticatorStaticStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'token_count?': 'number.integer >= 0 & number.integer <= 2147483647',
  'token_length?': 'number.integer >= 0 & number.integer <= 100',
}).describe('AuthenticatorStaticStage Serializer')

export type AuthenticatorStaticStageRequestSchema =
  typeof AuthenticatorStaticStageRequestSchema.infer

export const AuthenticatorTOTPChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  config_url: 'string',
}).describe('TOTP Setup challenge')

export type AuthenticatorTOTPChallengeSchema = typeof AuthenticatorTOTPChallengeSchema.infer

export const AuthenticatorTOTPChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  code: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('TOTP Challenge response, device is set by get_response_instance')

export type AuthenticatorTOTPChallengeResponseRequestSchema =
  typeof AuthenticatorTOTPChallengeResponseRequestSchema.infer

export const DigitsEnumSchema = type("'6' | '8'")

export type DigitsEnumSchema = typeof DigitsEnumSchema.infer

export const AuthenticatorTOTPStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  digits: DigitsEnumSchema,
}).describe('AuthenticatorTOTPStage Serializer')

export type AuthenticatorTOTPStageSchema = typeof AuthenticatorTOTPStageSchema.infer

export const AuthenticatorTOTPStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  digits: DigitsEnumSchema,
}).describe('AuthenticatorTOTPStage Serializer')

export type AuthenticatorTOTPStageRequestSchema = typeof AuthenticatorTOTPStageRequestSchema.infer

export const NotConfiguredActionEnumSchema = type("'skip' | 'deny' | 'configure'")

export type NotConfiguredActionEnumSchema = typeof NotConfiguredActionEnumSchema.infer

export const DeviceClassesEnumSchema = type(
  "'static' | 'totp' | 'webauthn' | 'duo' | 'sms' | 'email'",
)

export type DeviceClassesEnumSchema = typeof DeviceClassesEnumSchema.infer

export const UserVerificationEnumSchema = type("'required' | 'preferred' | 'discouraged'")

export type UserVerificationEnumSchema = typeof UserVerificationEnumSchema.infer

export const WebAuthnHintEnumSchema = type("'security-key' | 'client-device' | 'hybrid'")

export type WebAuthnHintEnumSchema = typeof WebAuthnHintEnumSchema.infer

export const WebAuthnDeviceTypeSchema = type({
  aaguid: 'string.uuid',
  description: 'string',
}).describe('WebAuthnDeviceType Serializer')

export type WebAuthnDeviceTypeSchema = typeof WebAuthnDeviceTypeSchema.infer

export const AuthenticatorValidateStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'not_configured_action?': NotConfiguredActionEnumSchema,
  'device_classes?': type(DeviceClassesEnumSchema)
    .array()
    .describe('Device classes which can be used to authenticate'),
  'configuration_stages?': type('string.uuid[]').describe(
    "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
  ),
  'last_auth_threshold?': type('string').describe(
    "If any of the user's device has been used within this threshold, this stage will be skipped",
  ),
  'webauthn_user_verification?': UserVerificationEnumSchema.describe(
    'Enforce user verification for WebAuthn devices.',
  ),
  'webauthn_hints?': type(WebAuthnHintEnumSchema).array(),
  'webauthn_additional_accepted_origins?': type('string[]').describe(
    'Additional trusted origins for WebAuthn authentication. Matched exactly.',
  ),
  'webauthn_allowed_device_types?': 'string.uuid[]',
  webauthn_allowed_device_types_obj: type(WebAuthnDeviceTypeSchema).array(),
  'email_otp_throttling_factor?': 'number',
  'sms_otp_throttling_factor?': 'number',
  'totp_otp_throttling_factor?': 'number',
  'static_otp_throttling_factor?': 'number',
}).describe('AuthenticatorValidateStage Serializer')

export type AuthenticatorValidateStageSchema = typeof AuthenticatorValidateStageSchema.infer

export const AuthenticatorValidateStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'not_configured_action?': NotConfiguredActionEnumSchema,
  'device_classes?': type(DeviceClassesEnumSchema)
    .array()
    .describe('Device classes which can be used to authenticate'),
  'configuration_stages?': type('string.uuid[]').describe(
    "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
  ),
  'last_auth_threshold?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "If any of the user's device has been used within this threshold, this stage will be skipped",
    ),
  'webauthn_user_verification?': UserVerificationEnumSchema.describe(
    'Enforce user verification for WebAuthn devices.',
  ),
  'webauthn_hints?': type(WebAuthnHintEnumSchema).array(),
  'webauthn_additional_accepted_origins?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe('Additional trusted origins for WebAuthn authentication. Matched exactly.'),
  'webauthn_allowed_device_types?': 'string.uuid[]',
  'email_otp_throttling_factor?': 'number',
  'sms_otp_throttling_factor?': 'number',
  'totp_otp_throttling_factor?': 'number',
  'static_otp_throttling_factor?': 'number',
}).describe('AuthenticatorValidateStage Serializer')

export type AuthenticatorValidateStageRequestSchema =
  typeof AuthenticatorValidateStageRequestSchema.infer

export const DeviceChallengeSchema = type({
  device_class: DeviceClassesEnumSchema,
  device_uid: 'string',
  challenge: type({ '[string]': 'unknown' }),
  last_used: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).describe('Single device challenge')

export type DeviceChallengeSchema = typeof DeviceChallengeSchema.infer

export const SelectableStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  verbose_name: 'string',
  meta_model_name: 'string',
}).describe('Serializer for stages which can be selected by users')

export type SelectableStageSchema = typeof SelectableStageSchema.infer

export const AuthenticatorValidationChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  device_challenges: type(DeviceChallengeSchema).array(),
  configuration_stages: type(SelectableStageSchema).array(),
}).describe('Authenticator challenge')

export type AuthenticatorValidationChallengeSchema =
  typeof AuthenticatorValidationChallengeSchema.infer

export const DeviceChallengeRequestSchema = type({
  device_class: DeviceClassesEnumSchema,
  device_uid: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  challenge: type({ '[string]': 'unknown' }),
  last_used: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).describe('Single device challenge')

export type DeviceChallengeRequestSchema = typeof DeviceChallengeRequestSchema.infer

export const AuthenticatorValidationChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'selected_challenge?': DeviceChallengeRequestSchema,
  'selected_stage?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'code?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'webauthn?': type({ '[string]': 'unknown' }),
  'duo?': 'number.integer',
}).describe('Challenge used for Code-based and WebAuthn authenticators')

export type AuthenticatorValidationChallengeResponseRequestSchema =
  typeof AuthenticatorValidationChallengeResponseRequestSchema.infer

export const AuthenticatorWebAuthnChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  registration: type({ '[string]': 'unknown' }),
}).describe('WebAuthn Challenge')

export type AuthenticatorWebAuthnChallengeSchema = typeof AuthenticatorWebAuthnChallengeSchema.infer

export const AuthenticatorWebAuthnChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  response: type({ '[string]': 'unknown' }),
}).describe('WebAuthn Challenge response')

export type AuthenticatorWebAuthnChallengeResponseRequestSchema =
  typeof AuthenticatorWebAuthnChallengeResponseRequestSchema.infer

export const AuthenticatorWebAuthnStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'user_verification?': UserVerificationEnumSchema,
  'authenticator_attachment?': type(AuthenticatorAttachmentEnumSchema).or('null'),
  'resident_key_requirement?': UserVerificationEnumSchema,
  'hints?': type(WebAuthnHintEnumSchema).array(),
  'additional_accepted_origins?': type('string[]').describe(
    'Additional trusted origins for WebAuthn registration. Matched exactly.',
  ),
  'device_type_restrictions?': 'string.uuid[]',
  device_type_restrictions_obj: type(WebAuthnDeviceTypeSchema).array(),
  'max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
}).describe('AuthenticatorWebAuthnStage Serializer')

export type AuthenticatorWebAuthnStageSchema = typeof AuthenticatorWebAuthnStageSchema.infer

export const AuthenticatorWebAuthnStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'user_verification?': UserVerificationEnumSchema,
  'authenticator_attachment?': type(AuthenticatorAttachmentEnumSchema).or('null'),
  'resident_key_requirement?': UserVerificationEnumSchema,
  'hints?': type(WebAuthnHintEnumSchema).array(),
  'additional_accepted_origins?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe('Additional trusted origins for WebAuthn registration. Matched exactly.'),
  'device_type_restrictions?': 'string.uuid[]',
  'max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
}).describe('AuthenticatorWebAuthnStage Serializer')

export type AuthenticatorWebAuthnStageRequestSchema =
  typeof AuthenticatorWebAuthnStageRequestSchema.infer

export const AuthorizationCodeAuthMethodEnumSchema = type("'basic_auth' | 'post_body'")

export type AuthorizationCodeAuthMethodEnumSchema =
  typeof AuthorizationCodeAuthMethodEnumSchema.infer

export const AutoSubmitChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Pseudo class for autosubmit response')

export type AutoSubmitChallengeResponseRequestSchema =
  typeof AutoSubmitChallengeResponseRequestSchema.infer

export const AutocompleteSchema = type({ '[string]': 'unknown' })

export type AutocompleteSchema = typeof AutocompleteSchema.infer

export const AutosubmitChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  url: 'string',
  attrs: type({ '[string]': 'string' }),
  'title?': 'string',
}).describe('Autosubmit challenge used to send and navigate a POST request')

export type AutosubmitChallengeSchema = typeof AutosubmitChallengeSchema.infer

export const BackendsEnumSchema = type(
  "'authentik.core.auth.InbuiltBackend' | 'authentik.core.auth.TokenBackend' | 'authentik.sources.ldap.auth.LDAPBackend' | 'authentik.sources.kerberos.auth.KerberosBackend'",
)

export type BackendsEnumSchema = typeof BackendsEnumSchema.infer

export const BindingTypeEnumSchema = type("'REDIRECT' | 'POST' | 'POST_AUTO'")

export type BindingTypeEnumSchema = typeof BindingTypeEnumSchema.infer

export const MetadataSchema = type({
  name: 'string',
  labels: type({ '[string]': 'unknown' }),
}).describe('Serializer for blueprint metadata')

export type MetadataSchema = typeof MetadataSchema.infer

export const BlueprintFileSchema = type({
  path: 'string',
  last_m: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  hash: 'string',
  meta: MetadataSchema,
})

export type BlueprintFileSchema = typeof BlueprintFileSchema.infer

export const LogLevelEnumSchema = type(
  "'critical' | 'exception' | 'error' | 'warn' | 'warning' | 'info' | 'debug' | 'notset'",
)

export type LogLevelEnumSchema = typeof LogLevelEnumSchema.infer

export const LogEventSchema = type({
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  log_level: LogLevelEnumSchema,
  logger: 'string',
  event: 'string',
  attributes: type({ '[string]': 'unknown' }),
}).describe('Single log message with all context logged.')

export type LogEventSchema = typeof LogEventSchema.infer

export const BlueprintImportResultSchema = type({
  logs: type(LogEventSchema).array(),
  success: 'boolean',
  imported: 'boolean',
}).describe('Logs of an attempted blueprint import')

export type BlueprintImportResultSchema = typeof BlueprintImportResultSchema.infer

export const BlueprintInstanceStatusEnumSchema = type(
  "'successful' | 'warning' | 'error' | 'orphaned' | 'unknown'",
)

export type BlueprintInstanceStatusEnumSchema = typeof BlueprintInstanceStatusEnumSchema.infer

export const BlueprintInstanceSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'path?': 'string',
  'context?': type({ '[string]': 'unknown' }),
  last_applied: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_applied_hash: 'string',
  status: BlueprintInstanceStatusEnumSchema,
  'enabled?': 'boolean',
  managed_models: 'string[]',
  metadata: type({ '[string]': 'unknown' }),
  'content?': 'string',
}).describe('Info about a single blueprint instance file')

export type BlueprintInstanceSchema = typeof BlueprintInstanceSchema.infer

export const BlueprintInstanceRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'path?': 'string',
  'context?': type({ '[string]': 'unknown' }),
  'enabled?': 'boolean',
  'content?': 'string',
}).describe('Info about a single blueprint instance file')

export type BlueprintInstanceRequestSchema = typeof BlueprintInstanceRequestSchema.infer

export const BlueprintUploadRequestSchema = type({
  'file?': 'File',
  'path?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'context?': 'string',
}).describe('Serializer to upload file')

export type BlueprintUploadRequestSchema = typeof BlueprintUploadRequestSchema.infer

export const BrandSchema = type({
  brand_uuid: 'string.uuid',
  domain: type('string').describe(
    'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
  ),
  'default?': 'boolean',
  'branding_title?': 'string',
  'branding_logo?': 'string',
  'branding_favicon?': 'string',
  'branding_custom_css?': 'string',
  'branding_default_flow_background?': 'string',
  'branding_map_tiles?': type('string').describe(
    'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
  ),
  'flow_authentication?': 'string.uuid | null',
  'flow_user_switch?': 'string.uuid | null',
  'flow_invalidation?': 'string.uuid | null',
  'flow_recovery?': 'string.uuid | null',
  'flow_unenrollment?': 'string.uuid | null',
  'flow_user_settings?': 'string.uuid | null',
  'flow_device_code?': 'string.uuid | null',
  'flow_lockdown?': 'string.uuid | null',
  'flow_request?': 'string.uuid | null',
  'default_application?': type('string.uuid | null').describe(
    'When set, external users will be redirected to this application after authenticating.',
  ),
  'web_certificate?': type('string.uuid | null').describe(
    'Web Certificate used by the authentik Core webserver.',
  ),
  'client_certificates?': type('string.uuid[]').describe(
    'Certificates used for client authentication.',
  ),
  'attributes?': type({ '[string]': 'unknown' }),
}).describe('Brand Serializer')

export type BrandSchema = typeof BrandSchema.infer

export const BrandRequestSchema = type({
  domain: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
    ),
  'default?': 'boolean',
  'branding_title?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_logo?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_favicon?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_custom_css?': 'string',
  'branding_default_flow_background?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_map_tiles?': type('string').describe(
    'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
  ),
  'flow_authentication?': 'string.uuid | null',
  'flow_user_switch?': 'string.uuid | null',
  'flow_invalidation?': 'string.uuid | null',
  'flow_recovery?': 'string.uuid | null',
  'flow_unenrollment?': 'string.uuid | null',
  'flow_user_settings?': 'string.uuid | null',
  'flow_device_code?': 'string.uuid | null',
  'flow_lockdown?': 'string.uuid | null',
  'flow_request?': 'string.uuid | null',
  'default_application?': type('string.uuid | null').describe(
    'When set, external users will be redirected to this application after authenticating.',
  ),
  'web_certificate?': type('string.uuid | null').describe(
    'Web Certificate used by the authentik Core webserver.',
  ),
  'client_certificates?': type('string.uuid[]').describe(
    'Certificates used for client authentication.',
  ),
  'attributes?': type({ '[string]': 'unknown' }),
}).describe('Brand Serializer')

export type BrandRequestSchema = typeof BrandRequestSchema.infer

export const BulkDeleteSessionResponseSchema = type({ deleted: 'number.integer' })

export type BulkDeleteSessionResponseSchema = typeof BulkDeleteSessionResponseSchema.infer

export const CacheSchema = type({ count: 'number.integer' }).describe(
  'Generic cache stats for an object',
)

export type CacheSchema = typeof CacheSchema.infer

export const CaptchaChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  site_key: 'string',
  js_url: 'string',
  interactive: 'boolean',
}).describe('Site public key')

export type CaptchaChallengeSchema = typeof CaptchaChallengeSchema.infer

export const CaptchaChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Validate captcha token')

export type CaptchaChallengeResponseRequestSchema =
  typeof CaptchaChallengeResponseRequestSchema.infer

export const RequestContentTypeEnumSchema = type(
  "'application/x-www-form-urlencoded' | 'application/json'",
)

export type RequestContentTypeEnumSchema = typeof RequestContentTypeEnumSchema.infer

export const CaptchaStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  public_key: type('string').describe('Public key, acquired your captcha Provider.'),
  'js_url?': 'string',
  'api_url?': 'string',
  'request_content_type?': RequestContentTypeEnumSchema,
  'interactive?': 'boolean',
  'score_min_threshold?': 'number',
  'score_max_threshold?': 'number',
  'error_on_invalid_score?': type('boolean').describe(
    'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
  ),
}).describe('CaptchaStage Serializer')

export type CaptchaStageSchema = typeof CaptchaStageSchema.infer

export const CaptchaStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  public_key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Public key, acquired your captcha Provider.'),
  private_key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Private key, acquired your captcha Provider.'),
  'js_url?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'api_url?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'request_content_type?': RequestContentTypeEnumSchema,
  'interactive?': 'boolean',
  'score_min_threshold?': 'number',
  'score_max_threshold?': 'number',
  'error_on_invalid_score?': type('boolean').describe(
    'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
  ),
}).describe('CaptchaStage Serializer')

export type CaptchaStageRequestSchema = typeof CaptchaStageRequestSchema.infer

export const CertAttributeEnumSchema = type("'subject' | 'common_name' | 'email'")

export type CertAttributeEnumSchema = typeof CertAttributeEnumSchema.infer

export const CertificateDataSchema = type({ data: 'string' }).describe(
  "Get CertificateKeyPair's data",
)

export type CertificateDataSchema = typeof CertificateDataSchema.infer

export const CertificateGenerationRequestSchema = type({
  common_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'subject_alt_name?': 'string',
  validity_days: 'number.integer',
  'alg?': AlgEnumSchema,
}).describe('Certificate generation parameters')

export type CertificateGenerationRequestSchema = typeof CertificateGenerationRequestSchema.infer

export const CertificateKeyPairKeyTypeEnumSchema = type(
  "'rsa' | 'ec' | 'dsa' | 'ed25519' | 'ed448' | 'mldsa44' | 'mldsa65' | 'mldsa87'",
)

export type CertificateKeyPairKeyTypeEnumSchema = typeof CertificateKeyPairKeyTypeEnumSchema.infer

export const CertificateKeyPairSchema = type({
  pk: 'string.uuid',
  name: 'string',
  fingerprint_sha256: type('string | null').describe('SHA256 fingerprint of the certificate'),
  fingerprint_sha1: type('string | null').describe('SHA1 fingerprint of the certificate'),
  cert_expiry: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Certificate expiry date'),
  cert_subject: type('string | null').describe('Certificate subject as RFC4514 string'),
  private_key_available: type('boolean').describe(
    'Show if this keypair has a private key configured or not',
  ),
  key_type: type(CertificateKeyPairKeyTypeEnumSchema)
    .or('null')
    .describe("Key algorithm type detected from the certificate's public key"),
  certificate_download_url: type('string').describe('Get URL to download certificate'),
  private_key_download_url: type('string').describe('Get URL to download private key'),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
}).describe('CertificateKeyPair Serializer')

export type CertificateKeyPairSchema = typeof CertificateKeyPairSchema.infer

export const CertificateKeyPairRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  certificate_data: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('PEM-encoded Certificate data'),
  'key_data?': type('string').describe(
    'Optional Private Key. If this is set, you can use this keypair for encryption.',
  ),
}).describe('CertificateKeyPair Serializer')

export type CertificateKeyPairRequestSchema = typeof CertificateKeyPairRequestSchema.infer

export const ConsentPermissionSchema = type({ name: 'string', id: 'string' }).describe(
  'Permission used for consent',
)

export type ConsentPermissionSchema = typeof ConsentPermissionSchema.infer

export const ConsentChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  'header_text?': 'string',
  permissions: type(ConsentPermissionSchema).array(),
  additional_permissions: type(ConsentPermissionSchema).array(),
  token: 'string',
}).describe('Challenge info for consent screens')

export type ConsentChallengeSchema = typeof ConsentChallengeSchema.infer

export const DummyChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  name: 'string',
}).describe('Dummy challenge')

export type DummyChallengeSchema = typeof DummyChallengeSchema.infer

export const EmailChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
}).describe('Email challenge')

export type EmailChallengeSchema = typeof EmailChallengeSchema.infer

export const EndpointAgentChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  challenge: 'string',
  challenge_idle_timeout: 'number.integer',
}).describe('Signed challenge for authentik agent to respond to')

export type EndpointAgentChallengeSchema = typeof EndpointAgentChallengeSchema.infer

export const FlowErrorChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  request_id: 'string',
  'error?': 'string',
  'traceback?': 'string',
}).describe(
  'Challenge class when an unhandled error occurs during a stage. Normal users\nare shown an error message, superusers are shown a full stacktrace.',
)

export type FlowErrorChallengeSchema = typeof FlowErrorChallengeSchema.infer

export const FrameChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  url: 'string',
  'loading_overlay?': 'boolean',
  loading_text: 'string',
}).describe('Challenge type to render a frame')

export type FrameChallengeSchema = typeof FrameChallengeSchema.infer

export const RedirectChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  to: 'string',
  'final_redirect?': 'boolean',
  'continuous_login_hold?': 'boolean',
}).describe('Challenge type to redirect the client')

export type RedirectChallengeSchema = typeof RedirectChallengeSchema.infer

export const PlexAuthenticationChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  client_id: 'string',
  slug: 'string',
}).describe('Challenge shown to the user in identification stage')

export type PlexAuthenticationChallengeSchema = typeof PlexAuthenticationChallengeSchema.infer

export const TelegramLoginChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  bot_username: type('string').describe('Telegram bot username'),
  request_message_access: 'boolean',
}).describe('Base login challenge for Identification stage')

export type TelegramLoginChallengeSchema = typeof TelegramLoginChallengeSchema.infer

export const LoginChallengeTypesSchema = type(
  type(
    type(type(RedirectChallengeSchema).and({ component: "'xak-flow-redirect'" })).or(
      type(AppleLoginChallengeSchema).and({ component: "'ak-source-oauth-apple'" }),
    ),
  ).or(type(PlexAuthenticationChallengeSchema).and({ component: "'ak-source-plex'" })),
).or(type(TelegramLoginChallengeSchema).and({ component: "'ak-source-telegram'" }))

export type LoginChallengeTypesSchema = typeof LoginChallengeTypesSchema.infer

export const LoginSourceSchema = type({
  name: 'string',
  'icon_url?': 'string | null',
  'icon_themed_urls?': type(ThemedUrlsSchema).or('null'),
  'promoted?': 'boolean',
  challenge: LoginChallengeTypesSchema,
}).describe('Serializer for Login buttons of sources')

export type LoginSourceSchema = typeof LoginSourceSchema.infer

export const IdentificationChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  user_fields: 'string[] | null',
  'pending_user_identifier?': 'string | null',
  password_fields: 'boolean',
  'allow_show_password?': 'boolean',
  'application_pre?': 'string',
  'application_pre_launch?': 'string',
  flow_designation: FlowDesignationEnumSchema,
  'captcha_stage?': type(CaptchaChallengeSchema).or('null'),
  'enroll_url?': 'string',
  'recovery_url?': 'string',
  'passwordless_url?': 'string',
  primary_action: 'string',
  'sources?': type(LoginSourceSchema).array(),
  show_source_labels: 'boolean',
  'enable_remember_me?': 'boolean',
  'passkey_challenge?': type(type({ '[string]': 'unknown' })).or('null'),
}).describe('Identification challenges with all UI elements')

export type IdentificationChallengeSchema = typeof IdentificationChallengeSchema.infer

export const LogoutURLSchema = type({
  url: 'string',
  'provider_name?': 'string | null',
  'binding?': 'string | null',
  'saml_request?': 'string | null',
  'saml_response?': 'string | null',
  'saml_relay_state?': 'string | null',
}).describe('Data for a single logout URL')

export type LogoutURLSchema = typeof LogoutURLSchema.infer

export const IframeLogoutChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  'logout_urls?': type(LogoutURLSchema).array(),
}).describe('Challenge for iframe logout')

export type IframeLogoutChallengeSchema = typeof IframeLogoutChallengeSchema.infer

export const SAMLBindingsEnumSchema = type("'redirect' | 'post'")

export type SAMLBindingsEnumSchema = typeof SAMLBindingsEnumSchema.infer

export const NativeLogoutChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  'provider_name?': 'string',
  'is_complete?': 'boolean',
  'post_url?': 'string',
  'redirect_url?': 'string',
  'saml_binding?': SAMLBindingsEnumSchema,
  'saml_request?': 'string',
  'saml_response?': 'string',
  'saml_relay_state?': 'string',
}).describe('Challenge for native browser logout')

export type NativeLogoutChallengeSchema = typeof NativeLogoutChallengeSchema.infer

export const OAuthDeviceCodeChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
}).describe('OAuth Device code challenge')

export type OAuthDeviceCodeChallengeSchema = typeof OAuthDeviceCodeChallengeSchema.infer

export const OAuthDeviceCodeFinishChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
}).describe('Final challenge after user enters their code')

export type OAuthDeviceCodeFinishChallengeSchema = typeof OAuthDeviceCodeFinishChallengeSchema.infer

export const PasswordChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  'recovery_url?': 'string',
  'allow_show_password?': 'boolean',
}).describe('Password challenge UI fields')

export type PasswordChallengeSchema = typeof PasswordChallengeSchema.infer

export const PromptTypeEnumSchema = type.enumerated(
  'text',
  'text_area',
  'text_read_only',
  'text_area_read_only',
  'username',
  'email',
  'password',
  'password_viewable',
  'number',
  'checkbox',
  'radio-button-group',
  'dropdown',
  'date',
  'date-time',
  'file',
  'separator',
  'hidden',
  'static',
  'alert_info',
  'alert_warning',
  'alert_danger',
  'ak-locale',
)

export type PromptTypeEnumSchema = typeof PromptTypeEnumSchema.infer

export const PromptChoiceSchema = type({ value: 'string', label: 'string' }).describe(
  'Serializer for a single Choice field',
)

export type PromptChoiceSchema = typeof PromptChoiceSchema.infer

export const StagePromptSchema = type({
  field_key: 'string',
  label: 'string',
  type: PromptTypeEnumSchema,
  required: 'boolean',
  placeholder: 'string',
  initial_value: 'string',
  order: 'number.integer',
  sub_text: 'string',
  choices: type(type(PromptChoiceSchema).array()).or('null'),
}).describe('Serializer for a single Prompt field')

export type StagePromptSchema = typeof StagePromptSchema.infer

export const PromptChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  fields: type(StagePromptSchema).array(),
}).describe('Initial challenge being sent, define fields')

export type PromptChallengeSchema = typeof PromptChallengeSchema.infer

export const SessionEndChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
  'application_name?': 'string',
  'application_launch_url?': 'string',
  'invalidation_flow_url?': 'string',
  'overview_url?': 'string',
  brand_name: 'string',
}).describe('Challenge for ending a session')

export type SessionEndChallengeSchema = typeof SessionEndChallengeSchema.infer

export const ShellChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  body: 'string',
}).describe('challenge type to render HTML as-is')

export type ShellChallengeSchema = typeof ShellChallengeSchema.infer

export const UserLoginChallengeSchema = type({
  'flow_info?': ContextualFlowInfoSchema,
  'component?': 'string',
  'response_errors?': type({ '[string]': type(ErrorDetailSchema).array() }),
  pending_user: 'string',
  pending_user_avatar: 'string',
}).describe('Empty challenge')

export type UserLoginChallengeSchema = typeof UserLoginChallengeSchema.infer

export const ChallengeTypesSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(AccessDeniedChallengeSchema).and({
                                                            component: "'ak-stage-access-denied'",
                                                          }),
                                                        ).or(
                                                          type(AppleLoginChallengeSchema).and({
                                                            component: "'ak-source-oauth-apple'",
                                                          }),
                                                        ),
                                                      ).or(
                                                        type(AuthenticatorDuoChallengeSchema).and({
                                                          component: "'ak-stage-authenticator-duo'",
                                                        }),
                                                      ),
                                                    ).or(
                                                      type(AuthenticatorEmailChallengeSchema).and({
                                                        component: "'ak-stage-authenticator-email'",
                                                      }),
                                                    ),
                                                  ).or(
                                                    type(AuthenticatorSMSChallengeSchema).and({
                                                      component: "'ak-stage-authenticator-sms'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type(AuthenticatorStaticChallengeSchema).and({
                                                    component: "'ak-stage-authenticator-static'",
                                                  }),
                                                ),
                                              ).or(
                                                type(AuthenticatorTOTPChallengeSchema).and({
                                                  component: "'ak-stage-authenticator-totp'",
                                                }),
                                              ),
                                            ).or(
                                              type(AuthenticatorValidationChallengeSchema).and({
                                                component: "'ak-stage-authenticator-validate'",
                                              }),
                                            ),
                                          ).or(
                                            type(AuthenticatorWebAuthnChallengeSchema).and({
                                              component: "'ak-stage-authenticator-webauthn'",
                                            }),
                                          ),
                                        ).or(
                                          type(AutosubmitChallengeSchema).and({
                                            component: "'ak-stage-autosubmit'",
                                          }),
                                        ),
                                      ).or(
                                        type(CaptchaChallengeSchema).and({
                                          component: "'ak-stage-captcha'",
                                        }),
                                      ),
                                    ).or(
                                      type(ConsentChallengeSchema).and({
                                        component: "'ak-stage-consent'",
                                      }),
                                    ),
                                  ).or(
                                    type(DummyChallengeSchema).and({
                                      component: "'ak-stage-dummy'",
                                    }),
                                  ),
                                ).or(
                                  type(EmailChallengeSchema).and({ component: "'ak-stage-email'" }),
                                ),
                              ).or(
                                type(EndpointAgentChallengeSchema).and({
                                  component: "'ak-stage-endpoint-agent'",
                                }),
                              ),
                            ).or(
                              type(FlowErrorChallengeSchema).and({
                                component: "'ak-stage-flow-error'",
                              }),
                            ),
                          ).or(type(FrameChallengeSchema).and({ component: "'xak-flow-frame'" })),
                        ).or(
                          type(IdentificationChallengeSchema).and({
                            component: "'ak-stage-identification'",
                          }),
                        ),
                      ).or(
                        type(IframeLogoutChallengeSchema).and({
                          component: "'ak-provider-iframe-logout'",
                        }),
                      ),
                    ).or(
                      type(NativeLogoutChallengeSchema).and({
                        component: "'ak-provider-saml-native-logout'",
                      }),
                    ),
                  ).or(
                    type(OAuthDeviceCodeChallengeSchema).and({
                      component: "'ak-provider-oauth2-device-code'",
                    }),
                  ),
                ).or(
                  type(OAuthDeviceCodeFinishChallengeSchema).and({
                    component: "'ak-provider-oauth2-device-code-finish'",
                  }),
                ),
              ).or(type(PasswordChallengeSchema).and({ component: "'ak-stage-password'" })),
            ).or(type(PlexAuthenticationChallengeSchema).and({ component: "'ak-source-plex'" })),
          ).or(type(PromptChallengeSchema).and({ component: "'ak-stage-prompt'" })),
        ).or(type(RedirectChallengeSchema).and({ component: "'xak-flow-redirect'" })),
      ).or(type(SessionEndChallengeSchema).and({ component: "'ak-stage-session-end'" })),
    ).or(type(ShellChallengeSchema).and({ component: "'xak-flow-shell'" })),
  ).or(type(TelegramLoginChallengeSchema).and({ component: "'ak-source-telegram'" })),
).or(type(UserLoginChallengeSchema).and({ component: "'ak-stage-user-login'" }))

export type ChallengeTypesSchema = typeof ChallengeTypesSchema.infer

export const ClientTypeEnumSchema = type("'confidential' | 'public'")

export type ClientTypeEnumSchema = typeof ClientTypeEnumSchema.infer

export const CompatibilityModeEnumSchema = type(
  "'default' | 'aws' | 'slack' | 'sfdc' | 'gitlab' | 'webex' | 'vcenter'",
)

export type CompatibilityModeEnumSchema = typeof CompatibilityModeEnumSchema.infer

export const RACProviderAuthModeEnumSchema = type("'static' | 'prompt'")

export type RACProviderAuthModeEnumSchema = typeof RACProviderAuthModeEnumSchema.infer

export const RACProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'settings?': type({ '[string]': 'unknown' }),
  outpost_set: 'string[]',
  'access_group?': type('string.uuid | null').describe(
    'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
  ),
  'maximum_connections?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
  ),
  'auth_mode?': RACProviderAuthModeEnumSchema,
  'connection_expiry?': type('string').describe(
    'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
  ),
  'delete_token_on_disconnect?': type('boolean').describe(
    'When set to true, connection tokens will be deleted upon disconnect.',
  ),
}).describe('RACProvider Serializer')

export type RACProviderSchema = typeof RACProviderSchema.infer

export const ConnectionTokenSchema = type({
  'pk?': 'string.uuid',
  provider: 'number.integer',
  provider_obj: RACProviderSchema,
  device: 'string.uuid',
  device_name: 'string',
  user: PartialUserSchema,
}).describe('ConnectionToken Serializer')

export type ConnectionTokenSchema = typeof ConnectionTokenSchema.infer

export const ConnectionTokenRequestSchema = type({
  'pk?': 'string.uuid',
  provider: 'number.integer',
  device: 'string.uuid',
}).describe('ConnectionToken Serializer')

export type ConnectionTokenRequestSchema = typeof ConnectionTokenRequestSchema.infer

export const ConnectorSchema = type({
  'connector_uuid?': 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
})

export type ConnectorSchema = typeof ConnectorSchema.infer

export const ConsentChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Consent challenge response, any valid response request is valid')

export type ConsentChallengeResponseRequestSchema =
  typeof ConsentChallengeResponseRequestSchema.infer

export const ConsentModeEnumSchema = type("'always_require' | 'permanent' | 'expiring'")

export type ConsentModeEnumSchema = typeof ConsentModeEnumSchema.infer

export const ConsentStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'mode?': ConsentModeEnumSchema,
  'consent_expire_in?': type('string').describe(
    'Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).',
  ),
}).describe('ConsentStage Serializer')

export type ConsentStageSchema = typeof ConsentStageSchema.infer

export const ConsentStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'mode?': ConsentModeEnumSchema,
  'consent_expire_in?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).'),
}).describe('ConsentStage Serializer')

export type ConsentStageRequestSchema = typeof ConsentStageRequestSchema.infer

export const ContentTypeSchema = type({
  id: 'number.integer',
  app_label: 'string',
  model: 'string',
  verbose_name_plural: 'string',
  fully_qualified_model: 'string',
})

export type ContentTypeSchema = typeof ContentTypeSchema.infer

export const ContentTypeEnumSchema = type(
  "'authentik_core.application' | 'authentik_core.group' | 'authentik_rbac.role'",
)

export type ContentTypeEnumSchema = typeof ContentTypeEnumSchema.infer

export const CountryCodeEnumSchema = type.enumerated(
  'AF',
  'AX',
  'AL',
  'DZ',
  'AS',
  'AD',
  'AO',
  'AI',
  'AQ',
  'AG',
  'AR',
  'AM',
  'AW',
  'AU',
  'AT',
  'AZ',
  'BS',
  'BH',
  'BD',
  'BB',
  'BY',
  'BE',
  'BZ',
  'BJ',
  'BM',
  'BT',
  'BO',
  'BQ',
  'BA',
  'BW',
  'BV',
  'BR',
  'IO',
  'BN',
  'BG',
  'BF',
  'BI',
  'CV',
  'KH',
  'CM',
  'CA',
  'KY',
  'CF',
  'TD',
  'CL',
  'CN',
  'CX',
  'CC',
  'CO',
  'KM',
  'CG',
  'CK',
  'CR',
  'CI',
  'HR',
  'CU',
  'CW',
  'CY',
  'CZ',
  'CD',
  'DK',
  'DJ',
  'DM',
  'DO',
  'EC',
  'EG',
  'SV',
  'GQ',
  'ER',
  'EE',
  'SZ',
  'ET',
  'FK',
  'FO',
  'FJ',
  'FI',
  'FR',
  'GF',
  'PF',
  'TF',
  'GA',
  'GM',
  'GE',
  'DE',
  'GH',
  'GI',
  'GR',
  'GL',
  'GD',
  'GP',
  'GU',
  'GT',
  'GG',
  'GN',
  'GW',
  'GY',
  'HT',
  'HM',
  'HN',
  'HK',
  'HU',
  'IS',
  'IN',
  'ID',
  'IR',
  'IQ',
  'IE',
  'IM',
  'IL',
  'IT',
  'JM',
  'JP',
  'JE',
  'JO',
  'KZ',
  'KE',
  'KI',
  'KW',
  'KG',
  'LA',
  'LV',
  'LB',
  'LS',
  'LR',
  'LY',
  'LI',
  'LT',
  'LU',
  'MO',
  'MG',
  'MW',
  'MY',
  'MV',
  'ML',
  'MT',
  'MH',
  'MQ',
  'MR',
  'MU',
  'YT',
  'MX',
  'FM',
  'MD',
  'MC',
  'MN',
  'ME',
  'MS',
  'MA',
  'MZ',
  'MM',
  'NA',
  'NR',
  'NP',
  'NL',
  'NC',
  'NZ',
  'NI',
  'NE',
  'NG',
  'NU',
  'NF',
  'KP',
  'MK',
  'MP',
  'NO',
  'OM',
  'PK',
  'PW',
  'PS',
  'PA',
  'PG',
  'PY',
  'PE',
  'PH',
  'PN',
  'PL',
  'PT',
  'PR',
  'QA',
  'RE',
  'RO',
  'RU',
  'RW',
  'BL',
  'SH',
  'KN',
  'LC',
  'MF',
  'PM',
  'VC',
  'WS',
  'SM',
  'ST',
  'SA',
  'SN',
  'RS',
  'SC',
  'SL',
  'SG',
  'SX',
  'SK',
  'SI',
  'SB',
  'SO',
  'ZA',
  'GS',
  'KR',
  'SS',
  'ES',
  'LK',
  'SD',
  'SR',
  'SJ',
  'SE',
  'CH',
  'SY',
  'TW',
  'TJ',
  'TZ',
  'TH',
  'TL',
  'TG',
  'TK',
  'TO',
  'TT',
  'TN',
  'TR',
  'TM',
  'TC',
  'TV',
  'UG',
  'UA',
  'AE',
  'GB',
  'UM',
  'US',
  'UY',
  'UZ',
  'VU',
  'VA',
  'VE',
  'VN',
  'VG',
  'VI',
  'WF',
  'EH',
  'YE',
  'ZM',
  'ZW',
)

export type CountryCodeEnumSchema = typeof CountryCodeEnumSchema.infer

export const FooterLinkSchema = type({ href: 'string | null', name: 'string' }).describe(
  'Links returned in Config API',
)

export type FooterLinkSchema = typeof FooterLinkSchema.infer

export const UiThemeEnumSchema = type("'automatic' | 'light' | 'dark'")

export type UiThemeEnumSchema = typeof UiThemeEnumSchema.infer

export const CurrentBrandSchema = type({
  matched_domain: 'string',
  branding_title: 'string',
  branding_logo: 'string',
  branding_logo_themed_urls: type(ThemedUrlsSchema).or('null'),
  branding_favicon: 'string',
  branding_favicon_themed_urls: type(ThemedUrlsSchema).or('null'),
  branding_custom_css: 'string',
  branding_map_tiles: 'string',
  ui_footer_links: type(FooterLinkSchema).array(),
  ui_theme: UiThemeEnumSchema,
  'flow_authentication?': 'string',
  'flow_user_switch?': 'string',
  'flow_invalidation?': 'string',
  'flow_recovery?': 'string',
  'flow_unenrollment?': 'string',
  'flow_user_settings?': 'string',
  'flow_device_code?': 'string',
  'flow_lockdown?': 'string',
  'flow_request?': 'string',
  default_locale: 'string',
  flags: type({
    flows_continuous_login: type('boolean').describe(
      'Upon successful authentication, re-start authentication in other open tabs.',
    ),
  }),
}).describe('Partial brand information for styling')

export type CurrentBrandSchema = typeof CurrentBrandSchema.infer

export const CustomPermissionSchema = type({
  pk: 'number.integer',
  codename: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  model: 'string',
  permission: 'string',
})

export type CustomPermissionSchema = typeof CustomPermissionSchema.infer

export const CustomPermissionRequestSchema = type({
  codename: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  model: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type CustomPermissionRequestSchema = typeof CustomPermissionRequestSchema.infer

export const DataExportSchema = type({
  id: 'string.uuid',
  requested_by: PartialUserSchema,
  requested_on: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  content_type: ContentTypeSchema,
  query_params: type({ '[string]': 'unknown' }),
  file_url: 'string',
  completed: 'boolean',
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type DataExportSchema = typeof DataExportSchema.infer

export const DeliveryMethodEnumSchema = type(
  "'https://schemas.openid.net/secevent/risc/delivery-method/push' | 'https://schemas.openid.net/secevent/risc/delivery-method/poll' | 'urn:ietf:rfc:8935' | 'urn:ietf:rfc:8936'",
)

export type DeliveryMethodEnumSchema = typeof DeliveryMethodEnumSchema.infer

export const DenyStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'deny_message?': 'string',
}).describe('DenyStage Serializer')

export type DenyStageSchema = typeof DenyStageSchema.infer

export const DenyStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'deny_message?': 'string',
}).describe('DenyStage Serializer')

export type DenyStageRequestSchema = typeof DenyStageRequestSchema.infer

export const DetailedCountrySchema = type({ code: CountryCodeEnumSchema, name: 'string' })

export type DetailedCountrySchema = typeof DetailedCountrySchema.infer

export const DeviceSchema = type({
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  pk: 'string',
  name: 'string',
  type: type('string').describe('Get type of device'),
  confirmed: 'boolean',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_used: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  extra_description: type('string | null').describe('Get extra description'),
  external_id: type('string | null').describe('Get external Device ID'),
}).describe('Serializer for authenticator devices')

export type DeviceSchema = typeof DeviceSchema.infer

export const DeviceAccessGroupSchema = type({
  pbm_uuid: 'string.uuid',
  name: 'string',
  'attributes?': type({ '[string]': 'unknown' }),
})

export type DeviceAccessGroupSchema = typeof DeviceAccessGroupSchema.infer

export const DeviceAccessGroupRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
})

export type DeviceAccessGroupRequestSchema = typeof DeviceAccessGroupRequestSchema.infer

export const DeviceFactsOSFamilySchema = type(
  "'linux' | 'unix' | 'bsd' | 'windows' | 'mac_os' | 'android' | 'i_os' | 'other'",
)

export type DeviceFactsOSFamilySchema = typeof DeviceFactsOSFamilySchema.infer

export const OperatingSystemSchema = type({
  family: DeviceFactsOSFamilySchema,
  'name?': type('string').describe("Operating System name, such as 'Server 2022' or 'Ubuntu'"),
  'version?': type('string').describe(
    'Operating System version, must always be the version number but may contain build name',
  ),
  'arch?': 'string',
}).describe(
  'For example:\n{"family":"linux","name":"Ubuntu","version":"24.04.3 LTS (Noble Numbat)","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "mac_os", "name": "", "version": "26.2", "arch": "arm64"}',
)

export type OperatingSystemSchema = typeof OperatingSystemSchema.infer

export const DiskSchema = type({
  name: 'string',
  mountpoint: 'string',
  'label?': 'string',
  'capacity_total_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'capacity_used_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'encryption_enabled?': 'boolean',
})

export type DiskSchema = typeof DiskSchema.infer

export const NetworkInterfaceSchema = type({
  name: 'string',
  hardware_address: 'string',
  'ip_addresses?': 'string[]',
  'dns_servers?': 'string[]',
})

export type NetworkInterfaceSchema = typeof NetworkInterfaceSchema.infer

export const NetworkSchema = type({
  hostname: 'string',
  'firewall_enabled?': 'boolean',
  interfaces: type(NetworkInterfaceSchema).array(),
  'gateway?': 'string',
})

export type NetworkSchema = typeof NetworkSchema.infer

export const HardwareSchema = type({
  'model?': 'string',
  'manufacturer?': 'string',
  serial: 'string',
  'cpu_name?': 'string',
  'cpu_count?': 'number.integer',
  'memory_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type HardwareSchema = typeof HardwareSchema.infer

export const SoftwareSchema = type({
  name: 'string',
  'version?': 'string',
  source: 'string',
  'path?': 'string',
})

export type SoftwareSchema = typeof SoftwareSchema.infer

export const ProcessSchema = type({ id: 'number.integer', name: 'string', 'user?': 'string' })

export type ProcessSchema = typeof ProcessSchema.infer

export const DeviceUserSchema = type({
  id: 'string',
  'username?': 'string',
  'name?': 'string',
  'home?': 'string',
})

export type DeviceUserSchema = typeof DeviceUserSchema.infer

export const DeviceGroupSchema = type({ id: 'string', 'name?': 'string' })

export type DeviceGroupSchema = typeof DeviceGroupSchema.infer

export const DeviceFactsSchema = type({
  'os?': type(OperatingSystemSchema).or('null'),
  'disks?': type(type(DiskSchema).array()).or('null'),
  'network?': type(NetworkSchema).or('null'),
  'hardware?': type(HardwareSchema).or('null'),
  'software?': type(type(SoftwareSchema).array()).or('null'),
  'processes?': type(type(ProcessSchema).array()).or('null'),
  'users?': type(type(DeviceUserSchema).array()).or('null'),
  'groups?': type(type(DeviceGroupSchema).array()).or('null'),
  'vendor?': type({ '[string]': 'unknown' }),
})

export type DeviceFactsSchema = typeof DeviceFactsSchema.infer

export const VendorEnumSchema = type(
  "'goauthentik.io/@merged' | 'goauthentik.io/platform' | 'fleetdm.com' | 'chrome.google.com' | 'intune.microsoft.com'",
)

export type VendorEnumSchema = typeof VendorEnumSchema.infer

export const DeviceFactSnapshotSchema = type({
  data: DeviceFactsSchema,
  connection: 'string.uuid',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  expires: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  vendor: VendorEnumSchema,
})

export type DeviceFactSnapshotSchema = typeof DeviceFactSnapshotSchema.infer

export const DeviceConnectionSchema = type({
  device: 'string.uuid',
  connector: 'string.uuid',
  connector_obj: ConnectorSchema,
  latest_snapshot: type(DeviceFactSnapshotSchema).or('null'),
})

export type DeviceConnectionSchema = typeof DeviceConnectionSchema.infer

export const OperatingSystemRequestSchema = type({
  family: DeviceFactsOSFamilySchema,
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Operating System name, such as 'Server 2022' or 'Ubuntu'"),
  'version?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Operating System version, must always be the version number but may contain build name',
    ),
  'arch?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe(
  'For example:\n{"family":"linux","name":"Ubuntu","version":"24.04.3 LTS (Noble Numbat)","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "windows","name":"Server 2022 Datacenter","version":"10.0.20348.4405","arch":"amd64"}\n{"family": "mac_os", "name": "", "version": "26.2", "arch": "arm64"}',
)

export type OperatingSystemRequestSchema = typeof OperatingSystemRequestSchema.infer

export const DiskRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  mountpoint: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'label?': 'string',
  'capacity_total_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'capacity_used_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'encryption_enabled?': 'boolean',
})

export type DiskRequestSchema = typeof DiskRequestSchema.infer

export const NetworkInterfaceRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  hardware_address: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'ip_addresses?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'dns_servers?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
})

export type NetworkInterfaceRequestSchema = typeof NetworkInterfaceRequestSchema.infer

export const NetworkRequestSchema = type({
  hostname: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'firewall_enabled?': 'boolean',
  interfaces: type(NetworkInterfaceRequestSchema).array(),
  'gateway?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type NetworkRequestSchema = typeof NetworkRequestSchema.infer

export const HardwareRequestSchema = type({
  'model?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'manufacturer?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  serial: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'cpu_name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'cpu_count?': 'number.integer',
  'memory_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type HardwareRequestSchema = typeof HardwareRequestSchema.infer

export const SoftwareRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'version?': 'string',
  source: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'path?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type SoftwareRequestSchema = typeof SoftwareRequestSchema.infer

export const ProcessRequestSchema = type({
  id: 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ProcessRequestSchema = typeof ProcessRequestSchema.infer

export const DeviceUserRequestSchema = type({
  id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'username?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'home?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type DeviceUserRequestSchema = typeof DeviceUserRequestSchema.infer

export const DeviceGroupRequestSchema = type({
  id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type DeviceGroupRequestSchema = typeof DeviceGroupRequestSchema.infer

export const DeviceFactsRequestSchema = type({
  'os?': type(OperatingSystemRequestSchema).or('null'),
  'disks?': type(type(DiskRequestSchema).array()).or('null'),
  'network?': type(NetworkRequestSchema).or('null'),
  'hardware?': type(HardwareRequestSchema).or('null'),
  'software?': type(type(SoftwareRequestSchema).array()).or('null'),
  'processes?': type(type(ProcessRequestSchema).array()).or('null'),
  'users?': type(type(DeviceUserRequestSchema).array()).or('null'),
  'groups?': type(type(DeviceGroupRequestSchema).array()).or('null'),
  'vendor?': type({ '[string]': 'unknown' }),
})

export type DeviceFactsRequestSchema = typeof DeviceFactsRequestSchema.infer

export const DeviceSummarySchema = type({
  total_count: 'number.integer',
  unreachable_count: 'number.integer',
  outdated_agent_count: 'number.integer',
}).describe('Summary of registered devices')

export type DeviceSummarySchema = typeof DeviceSummarySchema.infer

export const PolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Policy Serializer')

export type PolicySchema = typeof PolicySchema.infer

export const PartialGroupSchema = type({
  pk: 'string.uuid',
  num_pk: type('number.integer').describe('Get a numerical, int32 ID for the group'),
  name: 'string',
  'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
  'attributes?': type({ '[string]': 'unknown' }),
}).describe('Partial Group Serializer, does not include child relations.')

export type PartialGroupSchema = typeof PartialGroupSchema.infer

export const DeviceUserBindingSchema = type({
  pk: 'string.uuid',
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  policy_obj: type(PolicySchema).or('null'),
  group_obj: type(PartialGroupSchema).or('null'),
  user_obj: type(PartialUserSchema).or('null'),
  target: 'string.uuid',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
  expires: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  expiring: 'boolean',
  'is_primary?': 'boolean',
  connector: 'string.uuid | null',
  connector_obj: ConnectorSchema,
}).describe('PolicyBinding Serializer')

export type DeviceUserBindingSchema = typeof DeviceUserBindingSchema.infer

export const DeviceUserBindingRequestSchema = type({
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  target: 'string.uuid',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
  'is_primary?': 'boolean',
}).describe('PolicyBinding Serializer')

export type DeviceUserBindingRequestSchema = typeof DeviceUserBindingRequestSchema.infer

export const DiagramEdgeTypeEnumSchema = type(
  "'proceed' | 'binding' | 'policy-passed' | 'policy-denied' | 'requirement-fulfilled' | 'requirement-unfulfilled'",
)

export type DiagramEdgeTypeEnumSchema = typeof DiagramEdgeTypeEnumSchema.infer

export const DiagramEdgeSchema = type({
  origin: 'string',
  target: 'string',
  type: DiagramEdgeTypeEnumSchema,
}).describe("Base serializer class which doesn't implement create/update methods")

export type DiagramEdgeSchema = typeof DiagramEdgeSchema.infer

export const DiagramNodeTypeEnumSchema = type(
  "'flow-start' | 'pre-flow-policies' | 'authentication-requirement' | 'stage' | 'policy' | 'flow-end'",
)

export type DiagramNodeTypeEnumSchema = typeof DiagramNodeTypeEnumSchema.infer

export const DiagramNodeSchema = type({
  identifier: 'string',
  type: DiagramNodeTypeEnumSchema,
  name: 'string',
  verbose_name: 'string',
  model: 'string',
  pk: 'string',
  component: 'string',
  binding_model: 'string',
  binding_pk: 'string',
  binding_order: 'number.integer | null',
}).describe("Base serializer class which doesn't implement create/update methods")

export type DiagramNodeSchema = typeof DiagramNodeSchema.infer

export const DigestAlgorithmEnumSchema = type(
  "'http://www.w3.org/2000/09/xmldsig#sha1' | 'http://www.w3.org/2001/04/xmlenc#sha256' | 'http://www.w3.org/2001/04/xmldsig-more#sha384' | 'http://www.w3.org/2001/04/xmlenc#sha512'",
)

export type DigestAlgorithmEnumSchema = typeof DigestAlgorithmEnumSchema.infer

export const DockerServiceConnectionSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  component: 'string',
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  url: type('string').describe(
    "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
  ),
  'tls_verification?': type('string.uuid | null').describe(
    "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
  ),
  'tls_authentication?': type('string.uuid | null').describe(
    'Certificate/Key used for authentication. Can be left empty for no authentication.',
  ),
}).describe('DockerServiceConnection Serializer')

export type DockerServiceConnectionSchema = typeof DockerServiceConnectionSchema.infer

export const DockerServiceConnectionRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
    ),
  'tls_verification?': type('string.uuid | null').describe(
    "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
  ),
  'tls_authentication?': type('string.uuid | null').describe(
    'Certificate/Key used for authentication. Can be left empty for no authentication.',
  ),
}).describe('DockerServiceConnection Serializer')

export type DockerServiceConnectionRequestSchema = typeof DockerServiceConnectionRequestSchema.infer

export const DummyChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Dummy challenge response')

export type DummyChallengeResponseRequestSchema = typeof DummyChallengeResponseRequestSchema.infer

export const DummyPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'result?': 'boolean',
  'wait_min?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wait_max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe('Dummy Policy Serializer')

export type DummyPolicySchema = typeof DummyPolicySchema.infer

export const DummyPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'result?': 'boolean',
  'wait_min?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wait_max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe('Dummy Policy Serializer')

export type DummyPolicyRequestSchema = typeof DummyPolicyRequestSchema.infer

export const DummyStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'throw_error?': 'boolean',
}).describe('DummyStage Serializer')

export type DummyStageSchema = typeof DummyStageSchema.infer

export const DummyStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'throw_error?': 'boolean',
}).describe('DummyStage Serializer')

export type DummyStageRequestSchema = typeof DummyStageRequestSchema.infer

export const DuoDeviceSchema = type({
  pk: 'number.integer',
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
  user: PartialUserSchema,
}).describe('Serializer for Duo authenticator devices')

export type DuoDeviceSchema = typeof DuoDeviceSchema.infer

export const DuoResponseEnumSchema = type("'success' | 'waiting' | 'invalid'")

export type DuoResponseEnumSchema = typeof DuoResponseEnumSchema.infer

export const DuoDeviceEnrollmentStatusSchema = type({ duo_response: DuoResponseEnumSchema })

export type DuoDeviceEnrollmentStatusSchema = typeof DuoDeviceEnrollmentStatusSchema.infer

export const DuoDeviceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
}).describe('Serializer for Duo authenticator devices')

export type DuoDeviceRequestSchema = typeof DuoDeviceRequestSchema.infer

export const EmailChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe(
  'Email challenge resposen. No fields. This challenge is\nalways declared invalid to give the user a chance to retry',
)

export type EmailChallengeResponseRequestSchema = typeof EmailChallengeResponseRequestSchema.infer

export const EmailDeviceSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
  pk: 'number.integer',
  email: 'string.email',
  user: PartialUserSchema,
}).describe('Serializer for email authenticator devices')

export type EmailDeviceSchema = typeof EmailDeviceSchema.infer

export const EmailDeviceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
}).describe('Serializer for email authenticator devices')

export type EmailDeviceRequestSchema = typeof EmailDeviceRequestSchema.infer

export const EmailStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'use_global_settings?': type('boolean').describe(
    'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
  ),
  'host?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string',
  'use_tls?': 'boolean',
  'use_ssl?': 'boolean',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'from_address?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'token_expiry?': type('string').describe(
    'Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).',
  ),
  'subject?': 'string',
  'template?': 'string',
  'activate_user_on_success?': type('boolean').describe('Activate users upon completion of stage.'),
  'recovery_max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
  'recovery_cache_timeout?': type('string').describe(
    'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
  ),
}).describe('EmailStage Serializer')

export type EmailStageSchema = typeof EmailStageSchema.infer

export const EmailStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'use_global_settings?': type('boolean').describe(
    'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
  ),
  'host?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string',
  'password?': 'string',
  'use_tls?': 'boolean',
  'use_ssl?': 'boolean',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'from_address?': type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
  'token_expiry?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
  'subject?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'activate_user_on_success?': type('boolean').describe('Activate users upon completion of stage.'),
  'recovery_max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
  'recovery_cache_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
    ),
}).describe('EmailStage Serializer')

export type EmailStageRequestSchema = typeof EmailStageRequestSchema.infer

export const EncryptionAlgorithmEnumSchema = type(
  "'http://www.w3.org/2001/04/xmlenc#aes128-cbc' | 'http://www.w3.org/2001/04/xmlenc#aes256-cbc' | 'http://www.w3.org/2009/xmlenc11#aes128-gcm' | 'http://www.w3.org/2009/xmlenc11#aes256-gcm'",
)

export type EncryptionAlgorithmEnumSchema = typeof EncryptionAlgorithmEnumSchema.infer

export const EndpointSchema = type({ id: 'string', functions: 'string[]' }).describe(
  "Base serializer class which doesn't implement create/update methods",
)

export type EndpointSchema = typeof EndpointSchema.infer

export const EndpointAgentChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'response?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
}).describe('Response to signed challenge')

export type EndpointAgentChallengeResponseRequestSchema =
  typeof EndpointAgentChallengeResponseRequestSchema.infer

export const ProtocolEnumSchema = type("'rdp' | 'vnc' | 'ssh'")

export type ProtocolEnumSchema = typeof ProtocolEnumSchema.infer

export const RACConnectionOverrideSchema = type({
  host: type('string').describe('Hostname/IP to connect to. Optionally specify the port.'),
  protocol: ProtocolEnumSchema,
}).describe('RACConnectionOverride Serializer')

export type RACConnectionOverrideSchema = typeof RACConnectionOverrideSchema.infer

export const EndpointDeviceSchema = type({
  'device_uuid?': 'string.uuid',
  pbm_uuid: 'string.uuid',
  name: 'string',
  'access_group?': 'string.uuid | null',
  'access_group_obj?': DeviceAccessGroupSchema,
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  facts: type(DeviceFactSnapshotSchema).or('null'),
  'attributes?': type({ '[string]': 'unknown' }),
  primary_binding_obj: type(DeviceUserBindingSchema).or('null'),
  rac: type(RACConnectionOverrideSchema).or('null'),
})

export type EndpointDeviceSchema = typeof EndpointDeviceSchema.infer

export const EndpointDeviceDetailsSchema = type({
  'device_uuid?': 'string.uuid',
  pbm_uuid: 'string.uuid',
  name: 'string',
  'access_group?': 'string.uuid | null',
  'access_group_obj?': DeviceAccessGroupSchema,
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  facts: type(DeviceFactSnapshotSchema).or('null'),
  'attributes?': type({ '[string]': 'unknown' }),
  primary_binding_obj: type(DeviceUserBindingSchema).or('null'),
  rac: type(RACConnectionOverrideSchema).or('null'),
  connections_obj: type(DeviceConnectionSchema).array(),
  policies: 'string.uuid[]',
  connections: 'string.uuid[]',
})

export type EndpointDeviceDetailsSchema = typeof EndpointDeviceDetailsSchema.infer

export const RACConnectionOverrideRequestSchema = type({
  host: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Hostname/IP to connect to. Optionally specify the port.'),
  protocol: ProtocolEnumSchema,
}).describe('RACConnectionOverride Serializer')

export type RACConnectionOverrideRequestSchema = typeof RACConnectionOverrideRequestSchema.infer

export const EndpointDeviceRequestSchema = type({
  'device_uuid?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'access_group?': 'string.uuid | null',
  'access_group_obj?': DeviceAccessGroupRequestSchema,
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'attributes?': type({ '[string]': 'unknown' }),
  rac: type(RACConnectionOverrideRequestSchema).or('null'),
})

export type EndpointDeviceRequestSchema = typeof EndpointDeviceRequestSchema.infer

export const StageModeEnumSchema = type("'optional' | 'required'")

export type StageModeEnumSchema = typeof StageModeEnumSchema.infer

export const EndpointStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  connector: 'string.uuid',
  connector_obj: ConnectorSchema,
  'mode?': StageModeEnumSchema,
}).describe('EndpointStage Serializer')

export type EndpointStageSchema = typeof EndpointStageSchema.infer

export const EndpointStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  connector: 'string.uuid',
  'mode?': StageModeEnumSchema,
}).describe('EndpointStage Serializer')

export type EndpointStageRequestSchema = typeof EndpointStageRequestSchema.infer

export const EnrollRequestSchema = type({
  device_serial: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  device_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe("Base serializer class which doesn't implement create/update methods")

export type EnrollRequestSchema = typeof EnrollRequestSchema.infer

export const EnrollmentTokenSchema = type({
  token_uuid: 'string.uuid',
  'device_group?': 'string.uuid | null',
  device_group_obj: type(DeviceAccessGroupSchema).or('null'),
  connector: 'string.uuid',
  name: 'string',
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type EnrollmentTokenSchema = typeof EnrollmentTokenSchema.infer

export const EnrollmentTokenRequestSchema = type({
  'device_group?': 'string.uuid | null',
  connector: 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type EnrollmentTokenRequestSchema = typeof EnrollmentTokenRequestSchema.infer

export const EventActionsSchema = type.enumerated(
  'login',
  'login_failed',
  'logout',
  'user_write',
  'user_offboarded',
  'user_expiration_warning',
  'suspicious_request',
  'password_set',
  'authenticator_locked',
  'authenticator_unlocked',
  'required_action_completed',
  'secret_view',
  'secret_rotate',
  'invitation_used',
  'authorize_application',
  'source_linked',
  'impersonation_started',
  'impersonation_ended',
  'flow_execution',
  'policy_execution',
  'policy_exception',
  'property_mapping_exception',
  'system_task_execution',
  'system_task_exception',
  'system_exception',
  'configuration_error',
  'configuration_warning',
  'model_created',
  'model_updated',
  'model_deleted',
  'email_sent',
  'update_available',
  'export_ready',
  'review_initiated',
  'review_overdue',
  'review_attested',
  'review_completed',
  'access_request_created',
  'access_request_approved',
  'access_request_denied',
  'access_request_revoked',
  'custom_',
)

export type EventActionsSchema = typeof EventActionsSchema.infer

export const EventSchema = type({
  pk: 'string.uuid',
  'user?': type({ '[string]': 'unknown' }),
  action: EventActionsSchema,
  app: 'string',
  'context?': type({ '[string]': 'unknown' }),
  'client_ip?': 'string | null',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'brand?': type({ '[string]': 'unknown' }),
}).describe('Event Serializer')

export type EventSchema = typeof EventSchema.infer

export const ModelEnumSchema = type.enumerated(
  'authentik_core.group',
  'authentik_core.user',
  'authentik_core.application',
  'authentik_core.applicationentitlement',
  'authentik_core.token',
  'authentik_core.objectattribute',
  'authentik_core.actor',
  'authentik_crypto.certificatekeypair',
  'authentik_endpoints.deviceuserbinding',
  'authentik_endpoints.deviceaccessgroup',
  'authentik_endpoints.endpointstage',
  'authentik_endpoints_connectors_agent.agentconnector',
  'authentik_endpoints_connectors_agent.agentdeviceuserbinding',
  'authentik_endpoints_connectors_agent.enrollmenttoken',
  'authentik_enterprise.license',
  'authentik_events.event',
  'authentik_events.notificationtransport',
  'authentik_events.notification',
  'authentik_events.notificationrule',
  'authentik_events.notificationwebhookmapping',
  'authentik_flows.flow',
  'authentik_flows.flowstagebinding',
  'authentik_outposts.dockerserviceconnection',
  'authentik_outposts.kubernetesserviceconnection',
  'authentik_outposts.outpost',
  'authentik_policies_dummy.dummypolicy',
  'authentik_policies_event_matcher.eventmatcherpolicy',
  'authentik_policies_expiry.passwordexpirypolicy',
  'authentik_policies_expression.expressionpolicy',
  'authentik_policies_geoip.geoippolicy',
  'authentik_policies_password.passwordpolicy',
  'authentik_policies_reputation.reputationpolicy',
  'authentik_policies.policybinding',
  'authentik_providers_ldap.ldapprovider',
  'authentik_providers_oauth2.scopemapping',
  'authentik_providers_oauth2.oauth2provider',
  'authentik_providers_oauth2.oauth2dynamicclientregistration',
  'authentik_providers_proxy.proxyprovider',
  'authentik_providers_rac.racprovider',
  'authentik_providers_rac.racpropertymapping',
  'authentik_providers_radius.radiusprovider',
  'authentik_providers_radius.radiusproviderpropertymapping',
  'authentik_providers_saml.samlprovider',
  'authentik_providers_saml.samlpropertymapping',
  'authentik_providers_scim.scimprovider',
  'authentik_providers_scim.scimmapping',
  'authentik_rbac.role',
  'authentik_rbac.initialpermissions',
  'authentik_rbac.custompermission',
  'authentik_rbac.permissioncheck',
  'authentik_sources_kerberos.kerberossource',
  'authentik_sources_kerberos.kerberossourcepropertymapping',
  'authentik_sources_kerberos.userkerberossourceconnection',
  'authentik_sources_kerberos.groupkerberossourceconnection',
  'authentik_sources_ldap.ldapsource',
  'authentik_sources_ldap.ldapsourcepropertymapping',
  'authentik_sources_ldap.userldapsourceconnection',
  'authentik_sources_ldap.groupldapsourceconnection',
  'authentik_sources_oauth.oauthsource',
  'authentik_sources_oauth.oauthsourcepropertymapping',
  'authentik_sources_oauth.useroauthsourceconnection',
  'authentik_sources_oauth.groupoauthsourceconnection',
  'authentik_sources_plex.plexsource',
  'authentik_sources_plex.plexsourcepropertymapping',
  'authentik_sources_plex.userplexsourceconnection',
  'authentik_sources_plex.groupplexsourceconnection',
  'authentik_sources_saml.samlsource',
  'authentik_sources_saml.samlsourcepropertymapping',
  'authentik_sources_saml.usersamlsourceconnection',
  'authentik_sources_saml.groupsamlsourceconnection',
  'authentik_sources_scim.scimsource',
  'authentik_sources_scim.scimsourcepropertymapping',
  'authentik_sources_telegram.telegramsource',
  'authentik_sources_telegram.telegramsourcepropertymapping',
  'authentik_sources_telegram.usertelegramsourceconnection',
  'authentik_sources_telegram.grouptelegramsourceconnection',
  'authentik_stages_authenticator_duo.authenticatorduostage',
  'authentik_stages_authenticator_duo.duodevice',
  'authentik_stages_authenticator_email.authenticatoremailstage',
  'authentik_stages_authenticator_email.emaildevice',
  'authentik_stages_authenticator_sms.authenticatorsmsstage',
  'authentik_stages_authenticator_sms.smsdevice',
  'authentik_stages_authenticator_static.authenticatorstaticstage',
  'authentik_stages_authenticator_static.staticdevice',
  'authentik_stages_authenticator_totp.authenticatortotpstage',
  'authentik_stages_authenticator_totp.totpdevice',
  'authentik_stages_authenticator_validate.authenticatorvalidatestage',
  'authentik_stages_authenticator_webauthn.authenticatorwebauthnstage',
  'authentik_stages_authenticator_webauthn.webauthndevice',
  'authentik_stages_captcha.captchastage',
  'authentik_stages_consent.consentstage',
  'authentik_stages_deny.denystage',
  'authentik_stages_dummy.dummystage',
  'authentik_stages_email.emailstage',
  'authentik_stages_identification.identificationstage',
  'authentik_stages_invitation.invitationstage',
  'authentik_stages_invitation.invitation',
  'authentik_stages_password.passwordstage',
  'authentik_stages_prompt.prompt',
  'authentik_stages_prompt.promptstage',
  'authentik_stages_redirect.redirectstage',
  'authentik_stages_user_delete.userdeletestage',
  'authentik_stages_user_login.userloginstage',
  'authentik_stages_user_logout.userlogoutstage',
  'authentik_stages_user_write.userwritestage',
  'authentik_tasks_schedules.schedule',
  'authentik_brands.brand',
  'authentik_blueprints.blueprintinstance',
  'authentik_agents.agent',
  'authentik_endpoints_connectors_fleet.fleetconnector',
  'authentik_endpoints_connectors_google_chrome.googlechromeconnector',
  'authentik_endpoints_connectors_microsoft_intune.microsoftintuneconnector',
  'authentik_lifecycle.lifecyclerule',
  'authentik_lifecycle.lifecycleiteration',
  'authentik_lifecycle.review',
  'authentik_lifecycle.useroffboarding',
  'authentik_lifecycle.userexpirationrule',
  'authentik_policies_unique_password.uniquepasswordpolicy',
  'authentik_providers_google_workspace.googleworkspaceprovider',
  'authentik_providers_google_workspace.googleworkspaceprovidermapping',
  'authentik_providers_microsoft_entra.microsoftentraprovider',
  'authentik_providers_microsoft_entra.microsoftentraprovidermapping',
  'authentik_providers_ssf.ssfprovider',
  'authentik_providers_ws_federation.wsfederationprovider',
  'authentik_reports.dataexport',
  'authentik_requests.requestrulechildbinding',
  'authentik_requests.requestrulebinding',
  'authentik_requests.requestrule',
  'authentik_requests.grantrequest',
  'authentik_stages_account_lockdown.accountlockdownstage',
  'authentik_stages_authenticator_endpoint_gdtc.authenticatorendpointgdtcstage',
  'authentik_stages_mtls.mutualtlsstage',
  'authentik_stages_source.sourcestage',
)

export type ModelEnumSchema = typeof ModelEnumSchema.infer

export const EventMatcherPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'action?': type(EventActionsSchema)
    .or('null')
    .describe(
      'Match created events with this action type. When left empty, all action types will be matched.',
    ),
  'client_ip?': type('string | null').describe(
    "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
  ),
  'app?': type(AppEnumSchema)
    .or('null')
    .describe(
      'Match events created by selected application. When left empty, all applications are matched.',
    ),
  'model?': type(ModelEnumSchema)
    .or('null')
    .describe(
      "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
    ),
  'query?': 'string | null',
}).describe('Event Matcher Policy Serializer')

export type EventMatcherPolicySchema = typeof EventMatcherPolicySchema.infer

export const EventMatcherPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'action?': type(EventActionsSchema)
    .or('null')
    .describe(
      'Match created events with this action type. When left empty, all action types will be matched.',
    ),
  'client_ip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
    ),
  'app?': type(AppEnumSchema)
    .or('null')
    .describe(
      'Match events created by selected application. When left empty, all applications are matched.',
    ),
  'model?': type(ModelEnumSchema)
    .or('null')
    .describe(
      "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
    ),
  'query?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
}).describe('Event Matcher Policy Serializer')

export type EventMatcherPolicyRequestSchema = typeof EventMatcherPolicyRequestSchema.infer

export const EventRequestSchema = type({
  'user?': type({ '[string]': 'unknown' }),
  action: EventActionsSchema,
  app: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'context?': type({ '[string]': 'unknown' }),
  'client_ip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'brand?': type({ '[string]': 'unknown' }),
}).describe('Event Serializer')

export type EventRequestSchema = typeof EventRequestSchema.infer

export const EventStatsSchema = type({
  unique_users: 'number.integer',
  count_step: type({ '[string]': 'unknown' }),
}).describe('Count of unique users in events and aggregated counts per specified deltas')

export type EventStatsSchema = typeof EventStatsSchema.infer

export const EventTopPerUserSchema = type({
  application: type({ '[string]': 'unknown' }),
  counted_events: 'number.integer',
  unique_users: 'number.integer',
}).describe("Response object of Event's top_per_user")

export type EventTopPerUserSchema = typeof EventTopPerUserSchema.infer

export const EventVolumeSchema = type({
  action: EventActionsSchema,
  time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  count: 'number.integer',
}).describe('Count of events of action created on day for a single event action')

export type EventVolumeSchema = typeof EventVolumeSchema.infer

export const EventsRequestedEnumSchema = type(
  "'https://schemas.openid.net/secevent/caep/event-type/session-revoked' | 'https://schemas.openid.net/secevent/caep/event-type/token-claims-change' | 'https://schemas.openid.net/secevent/caep/event-type/credential-change' | 'https://schemas.openid.net/secevent/caep/event-type/assurance-level-change' | 'https://schemas.openid.net/secevent/caep/event-type/device-compliance-change' | 'https://schemas.openid.net/secevent/caep/event-type/session-established' | 'https://schemas.openid.net/secevent/caep/event-type/session-presented' | 'https://schemas.openid.net/secevent/caep/event-type/risk-level-change' | 'https://schemas.openid.net/secevent/ssf/event-type/verification'",
)

export type EventsRequestedEnumSchema = typeof EventsRequestedEnumSchema.infer

export const RoleSchema = type({ pk: 'string.uuid', name: 'string' }).describe('Role serializer')

export type RoleSchema = typeof RoleSchema.infer

export const UserTypeEnumSchema = type(
  "'internal' | 'external' | 'service_account' | 'internal_service_account'",
)

export type UserTypeEnumSchema = typeof UserTypeEnumSchema.infer

export const UserSchema = type({
  pk: 'number.integer',
  username: type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  name: type('string').describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  date_joined: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  is_superuser: 'boolean',
  'groups?': 'string.uuid[]',
  groups_obj: type(type(PartialGroupSchema).array()).or('null'),
  'roles?': 'string.uuid[]',
  roles_obj: type(type(RoleSchema).array()).or('null'),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  avatar: type('string').describe("User's avatar, either a http/https URL or a data URI"),
  'attributes?': type({ '[string]': 'unknown' }),
  uid: 'string',
  'path?': 'string',
  'type?': UserTypeEnumSchema,
  uuid: 'string.uuid',
  password_change_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  password_locked: type('boolean').describe(
    "Whether the user's password currently refuses authentication.",
  ),
  password_device: 'number.integer | null',
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('User Serializer')

export type UserSchema = typeof UserSchema.infer

export const ExpiringBaseGrantModelSchema = type({
  pk: 'number.integer',
  provider: ProviderSchema,
  user: UserSchema,
  is_expired: type('boolean').describe('Check if token is expired yet.'),
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  scope: 'string[]',
}).describe('Serializer for BaseGrantModel and ExpiringBaseGrant')

export type ExpiringBaseGrantModelSchema = typeof ExpiringBaseGrantModelSchema.infer

export const ExpressionPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  expression: 'string',
}).describe('Group Membership Policy Serializer')

export type ExpressionPolicySchema = typeof ExpressionPolicySchema.infer

export const ExpressionPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Membership Policy Serializer')

export type ExpressionPolicyRequestSchema = typeof ExpressionPolicyRequestSchema.infer

export const ExtraRoleObjectPermissionSchema = type({
  id: 'number.integer',
  codename: 'string',
  model: 'string',
  app_label: 'string',
  object_pk: 'string',
  name: 'string',
  app_label_verbose: type('string').describe("Get app label from permission's model"),
  model_verbose: type('string').describe("Get model label from permission's model"),
  object_description: type('string | null').describe(
    'Get model description from attached model. This operation takes at least\none additional query, and the description is only shown if the role has the\nview_ permission on the object',
  ),
}).describe('Role permission with additional object-related data')

export type ExtraRoleObjectPermissionSchema = typeof ExtraRoleObjectPermissionSchema.infer

export const FileListSchema = type({
  name: 'string',
  mime_type: 'string',
  url: 'string',
  'themed_urls?': type(ThemedUrlsSchema).or('null'),
}).describe("Base serializer class which doesn't implement create/update methods")

export type FileListSchema = typeof FileListSchema.infer

export const FileUploadRequestSchema = type({
  file: 'File',
  'name?': 'string',
  'usage?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe("Base serializer class which doesn't implement create/update methods")

export type FileUploadRequestSchema = typeof FileUploadRequestSchema.infer

export const FleetConnectorSchema = type({
  'connector_uuid?': 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  url: type('string.url').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  'headers_mapping?': type('string.uuid | null').describe(
    'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
  ),
  'map_users?': 'boolean',
  'map_teams_access_group?': 'boolean',
}).describe('FleetConnector Serializer')

export type FleetConnectorSchema = typeof FleetConnectorSchema.infer

export const FleetConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'headers_mapping?': type('string.uuid | null').describe(
    'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
  ),
  'map_users?': 'boolean',
  'map_teams_access_group?': 'boolean',
}).describe('FleetConnector Serializer')

export type FleetConnectorRequestSchema = typeof FleetConnectorRequestSchema.infer

export const FlowSchema = type({
  pk: 'string.uuid',
  policybindingmodel_ptr_id: 'string.uuid',
  name: 'string',
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Visible in the URL.'),
  title: type('string').describe('Shown as the Title in Flow pages.'),
  designation: FlowDesignationEnumSchema.describe(
    'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
  ),
  'background?': type('string').describe('Background shown during execution'),
  background_url: type('string').describe('Get the URL to the background image'),
  background_themed_urls: type(ThemedUrlsSchema).or('null'),
  stages: 'string.uuid[]',
  policies: 'string.uuid[]',
  cache_count: type('number.integer').describe('Get count of cached flows'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'compatibility_mode?': type('boolean').describe(
    'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
  ),
  export_url: type('string').describe('Get export URL for flow'),
  'layout?': FlowLayoutEnumSchema,
  'denied_action?': DeniedActionEnumSchema.describe(
    'Configure what should happen when a flow denies access to a user.',
  ),
  'authentication?': AuthenticationEnumSchema.describe(
    'Required level of authentication and authorization to access a flow.',
  ),
}).describe('Flow Serializer')

export type FlowSchema = typeof FlowSchema.infer

export const FrameChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Base class for all challenge responses')

export type FrameChallengeResponseRequestSchema = typeof FrameChallengeResponseRequestSchema.infer

export const IdentificationChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'uid_field?': 'string | null',
  'password?': 'string | null',
  'captcha_token?': 'string | null',
  'passkey?': type(type({ '[string]': 'unknown' })).or('null'),
}).describe('Identification challenge')

export type IdentificationChallengeResponseRequestSchema =
  typeof IdentificationChallengeResponseRequestSchema.infer

export const IframeLogoutChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Response for iframe logout')

export type IframeLogoutChallengeResponseRequestSchema =
  typeof IframeLogoutChallengeResponseRequestSchema.infer

export const NativeLogoutChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Response for native browser logout')

export type NativeLogoutChallengeResponseRequestSchema =
  typeof NativeLogoutChallengeResponseRequestSchema.infer

export const OAuthDeviceCodeChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  code: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Response that includes the user-entered device code')

export type OAuthDeviceCodeChallengeResponseRequestSchema =
  typeof OAuthDeviceCodeChallengeResponseRequestSchema.infer

export const OAuthDeviceCodeFinishChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Response that device has been authenticated and tab can be closed')

export type OAuthDeviceCodeFinishChallengeResponseRequestSchema =
  typeof OAuthDeviceCodeFinishChallengeResponseRequestSchema.infer

export const PasswordChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Password challenge response')

export type PasswordChallengeResponseRequestSchema =
  typeof PasswordChallengeResponseRequestSchema.infer

export const PlexAuthenticationChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Pseudo class for plex response')

export type PlexAuthenticationChallengeResponseRequestSchema =
  typeof PlexAuthenticationChallengeResponseRequestSchema.infer

export const PromptChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['component'].includes(key) || type('unknown').allows(value),
    ),
  )
  .describe('Validate response, fields are dynamically created based\non the stage')

export type PromptChallengeResponseRequestSchema = typeof PromptChallengeResponseRequestSchema.infer

export const RedirectChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  to: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Redirect challenge response')

export type RedirectChallengeResponseRequestSchema =
  typeof RedirectChallengeResponseRequestSchema.infer

export const TelegramChallengeResponseRequestSchema = type({
  id: 'number.integer',
  'first_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'photo_url?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  auth_date: 'number.integer',
  hash: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Base class for all challenge responses')

export type TelegramChallengeResponseRequestSchema =
  typeof TelegramChallengeResponseRequestSchema.infer

export const UserLoginChallengeResponseRequestSchema = type({
  'component?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  remember_me: 'boolean',
}).describe('User login challenge')

export type UserLoginChallengeResponseRequestSchema =
  typeof UserLoginChallengeResponseRequestSchema.infer

export const FlowChallengeResponseRequestSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(AppleChallengeResponseRequestSchema).and({
                                                    component: "'ak-source-oauth-apple'",
                                                  }),
                                                ).or(
                                                  type(
                                                    AuthenticatorDuoChallengeResponseRequestSchema,
                                                  ).and({
                                                    component: "'ak-stage-authenticator-duo'",
                                                  }),
                                                ),
                                              ).or(
                                                type(
                                                  AuthenticatorEmailChallengeResponseRequestSchema,
                                                ).and({
                                                  component: "'ak-stage-authenticator-email'",
                                                }),
                                              ),
                                            ).or(
                                              type(
                                                AuthenticatorSMSChallengeResponseRequestSchema,
                                              ).and({ component: "'ak-stage-authenticator-sms'" }),
                                            ),
                                          ).or(
                                            type(
                                              AuthenticatorStaticChallengeResponseRequestSchema,
                                            ).and({ component: "'ak-stage-authenticator-static'" }),
                                          ),
                                        ).or(
                                          type(AuthenticatorTOTPChallengeResponseRequestSchema).and(
                                            { component: "'ak-stage-authenticator-totp'" },
                                          ),
                                        ),
                                      ).or(
                                        type(
                                          AuthenticatorValidationChallengeResponseRequestSchema,
                                        ).and({ component: "'ak-stage-authenticator-validate'" }),
                                      ),
                                    ).or(
                                      type(AuthenticatorWebAuthnChallengeResponseRequestSchema).and(
                                        { component: "'ak-stage-authenticator-webauthn'" },
                                      ),
                                    ),
                                  ).or(
                                    type(AutoSubmitChallengeResponseRequestSchema).and({
                                      component: "'ak-stage-autosubmit'",
                                    }),
                                  ),
                                ).or(
                                  type(CaptchaChallengeResponseRequestSchema).and({
                                    component: "'ak-stage-captcha'",
                                  }),
                                ),
                              ).or(
                                type(ConsentChallengeResponseRequestSchema).and({
                                  component: "'ak-stage-consent'",
                                }),
                              ),
                            ).or(
                              type(DummyChallengeResponseRequestSchema).and({
                                component: "'ak-stage-dummy'",
                              }),
                            ),
                          ).or(
                            type(EmailChallengeResponseRequestSchema).and({
                              component: "'ak-stage-email'",
                            }),
                          ),
                        ).or(
                          type(EndpointAgentChallengeResponseRequestSchema).and({
                            component: "'ak-stage-endpoint-agent'",
                          }),
                        ),
                      ).or(
                        type(FrameChallengeResponseRequestSchema).and({
                          component: "'xak-flow-frame'",
                        }),
                      ),
                    ).or(
                      type(IdentificationChallengeResponseRequestSchema).and({
                        component: "'ak-stage-identification'",
                      }),
                    ),
                  ).or(
                    type(IframeLogoutChallengeResponseRequestSchema).and({
                      component: "'ak-provider-iframe-logout'",
                    }),
                  ),
                ).or(
                  type(NativeLogoutChallengeResponseRequestSchema).and({
                    component: "'ak-provider-saml-native-logout'",
                  }),
                ),
              ).or(
                type(OAuthDeviceCodeChallengeResponseRequestSchema).and({
                  component: "'ak-provider-oauth2-device-code'",
                }),
              ),
            ).or(
              type(OAuthDeviceCodeFinishChallengeResponseRequestSchema).and({
                component: "'ak-provider-oauth2-device-code-finish'",
              }),
            ),
          ).or(
            type(PasswordChallengeResponseRequestSchema).and({ component: "'ak-stage-password'" }),
          ),
        ).or(
          type(PlexAuthenticationChallengeResponseRequestSchema).and({
            component: "'ak-source-plex'",
          }),
        ),
      ).or(type(PromptChallengeResponseRequestSchema).and({ component: "'ak-stage-prompt'" })),
    ).or(type(RedirectChallengeResponseRequestSchema).and({ component: "'xak-flow-redirect'" })),
  ).or(type(TelegramChallengeResponseRequestSchema).and({ component: "'ak-source-telegram'" })),
).or(type(UserLoginChallengeResponseRequestSchema).and({ component: "'ak-stage-user-login'" }))

export type FlowChallengeResponseRequestSchema = typeof FlowChallengeResponseRequestSchema.infer

export const FlowDiagramSchema = type({
  nodes: type(DiagramNodeSchema).array(),
  edges: type(DiagramEdgeSchema).array(),
}).describe("Base serializer class which doesn't implement create/update methods")

export type FlowDiagramSchema = typeof FlowDiagramSchema.infer

export const StageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
}).describe('Stage Serializer')

export type StageSchema = typeof StageSchema.infer

export const InvalidResponseActionEnumSchema = type("'retry' | 'restart' | 'restart_with_context'")

export type InvalidResponseActionEnumSchema = typeof InvalidResponseActionEnumSchema.infer

export const FlowStageBindingSchema = type({
  pk: 'string.uuid',
  policybindingmodel_ptr_id: 'string.uuid',
  target: 'string.uuid',
  stage: 'string.uuid',
  stage_obj: StageSchema,
  'evaluate_on_plan?': type('boolean').describe(
    'Evaluate policies during the Flow planning process.',
  ),
  're_evaluate_policies?': type('boolean').describe(
    'Evaluate policies when the Stage is presented to the user.',
  ),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
    'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
  ),
}).describe('FlowStageBinding Serializer')

export type FlowStageBindingSchema = typeof FlowStageBindingSchema.infer

export const FlowInspectorPlanSchema = type({
  current_stage: FlowStageBindingSchema,
  next_planned_stage: FlowStageBindingSchema,
  plan_context: type({ '[string]': 'unknown' }).describe("Get the plan's context, sanitized"),
  session_id: type('string').describe('Get a unique session ID'),
}).describe('Serializer for an active FlowPlan')

export type FlowInspectorPlanSchema = typeof FlowInspectorPlanSchema.infer

export const FlowInspectionSchema = type({
  plans: type(FlowInspectorPlanSchema).array(),
  'current_plan?': FlowInspectorPlanSchema,
  is_completed: 'boolean',
}).describe('Serializer for inspect endpoint')

export type FlowInspectionSchema = typeof FlowInspectionSchema.infer

export const FlowRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Visible in the URL.'),
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Shown as the Title in Flow pages.'),
  designation: FlowDesignationEnumSchema.describe(
    'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
  ),
  'background?': type('string').describe('Background shown during execution'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'compatibility_mode?': type('boolean').describe(
    'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
  ),
  'layout?': FlowLayoutEnumSchema,
  'denied_action?': DeniedActionEnumSchema.describe(
    'Configure what should happen when a flow denies access to a user.',
  ),
  'authentication?': AuthenticationEnumSchema.describe(
    'Required level of authentication and authorization to access a flow.',
  ),
}).describe('Flow Serializer')

export type FlowRequestSchema = typeof FlowRequestSchema.infer

export const FlowStageBindingRequestSchema = type({
  target: 'string.uuid',
  stage: 'string.uuid',
  'evaluate_on_plan?': type('boolean').describe(
    'Evaluate policies during the Flow planning process.',
  ),
  're_evaluate_policies?': type('boolean').describe(
    'Evaluate policies when the Stage is presented to the user.',
  ),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
    'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
  ),
}).describe('FlowStageBinding Serializer')

export type FlowStageBindingRequestSchema = typeof FlowStageBindingRequestSchema.infer

export const ForceBindingEnumSchema = type(
  "'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST' | 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect'",
)

export type ForceBindingEnumSchema = typeof ForceBindingEnumSchema.infer

export const FormatEnumSchema = type("'json' | 'yaml'")

export type FormatEnumSchema = typeof FormatEnumSchema.infer

export const GenericErrorSchema = type({ detail: 'string', 'code?': 'string' }).describe(
  'Generic API Error',
)

export type GenericErrorSchema = typeof GenericErrorSchema.infer

export const GeoIPPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'asns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  countries: type(type(CountryCodeEnumSchema).array()).and(type('unknown[] <= 249')),
  countries_obj: type(
    type({
      code: type('string').narrow(
        (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
      ),
      name: 'string',
    }),
  ).array(),
  'check_history_distance?': 'boolean',
  'history_max_distance_km?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    ),
  'distance_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
  'history_login_count?': 'number.integer >= 0 & number.integer <= 2147483647',
  'check_impossible_travel?': 'boolean',
  'impossible_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
}).describe('GeoIP Policy Serializer')

export type GeoIPPolicySchema = typeof GeoIPPolicySchema.infer

export const GeoIPPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'asns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  countries: type(type(CountryCodeEnumSchema).array()).and(type('unknown[] <= 249')),
  'check_history_distance?': 'boolean',
  'history_max_distance_km?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    ),
  'distance_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
  'history_login_count?': 'number.integer >= 0 & number.integer <= 2147483647',
  'check_impossible_travel?': 'boolean',
  'impossible_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
}).describe('GeoIP Policy Serializer')

export type GeoIPPolicyRequestSchema = typeof GeoIPPolicyRequestSchema.infer

export const GeoipBindingEnumSchema = type(
  "'no_binding' | 'bind_continent' | 'bind_continent_country' | 'bind_continent_country_city'",
)

export type GeoipBindingEnumSchema = typeof GeoipBindingEnumSchema.infer

export const GlobalTaskStatusSchema = type({
  queued: 'number.integer',
  consumed: 'number.integer',
  preprocess: 'number.integer',
  running: 'number.integer',
  postprocess: 'number.integer',
  rejected: 'number.integer',
  done: 'number.integer',
  info: 'number.integer',
  warning: 'number.integer',
  error: 'number.integer',
})

export type GlobalTaskStatusSchema = typeof GlobalTaskStatusSchema.infer

export const GoogleChromeConnectorSchema = type({
  'connector_uuid?': 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  credentials: type({ '[string]': 'unknown' }),
  chrome_url: type('string | null').describe(
    'Full URL to be used in Google Workspace configuration',
  ),
}).describe('GoogleChromeConnector Serializer')

export type GoogleChromeConnectorSchema = typeof GoogleChromeConnectorSchema.infer

export const GoogleChromeConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  credentials: type({ '[string]': 'unknown' }),
}).describe('GoogleChromeConnector Serializer')

export type GoogleChromeConnectorRequestSchema = typeof GoogleChromeConnectorRequestSchema.infer

export const GoogleEndpointDeviceSchema = type({
  'pk?': 'string.uuid',
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
}).describe('Serializer for Endpoint authenticator devices')

export type GoogleEndpointDeviceSchema = typeof GoogleEndpointDeviceSchema.infer

export const GoogleEndpointDeviceRequestSchema = type({
  'pk?': 'string.uuid',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
}).describe('Serializer for Endpoint authenticator devices')

export type GoogleEndpointDeviceRequestSchema = typeof GoogleEndpointDeviceRequestSchema.infer

export const OutgoingSyncDeleteActionSchema = type("'do_nothing' | 'delete' | 'suspend'")

export type OutgoingSyncDeleteActionSchema = typeof OutgoingSyncDeleteActionSchema.infer

export const GoogleWorkspaceProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  delegated_subject: type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  credentials: type({ '[string]': 'unknown' }),
  'scopes?': 'string',
  'exclude_users_service_account?': 'boolean',
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'user_delete_action?': OutgoingSyncDeleteActionSchema,
  'group_delete_action?': OutgoingSyncDeleteActionSchema,
  default_group_email_domain: 'string',
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'sync_page_timeout?': type('string').describe('Timeout for synchronization of a single page'),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
}).describe('GoogleWorkspaceProvider Serializer')

export type GoogleWorkspaceProviderSchema = typeof GoogleWorkspaceProviderSchema.infer

export const GoogleWorkspaceProviderGroupSchema = type({
  id: 'string.uuid',
  google_id: 'string',
  group: 'string.uuid',
  group_obj: PartialGroupSchema,
  provider: 'number.integer',
  attributes: type({ '[string]': 'unknown' }),
}).describe('GoogleWorkspaceProviderGroup Serializer')

export type GoogleWorkspaceProviderGroupSchema = typeof GoogleWorkspaceProviderGroupSchema.infer

export const GoogleWorkspaceProviderGroupRequestSchema = type({
  google_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  group: 'string.uuid',
  provider: 'number.integer',
}).describe('GoogleWorkspaceProviderGroup Serializer')

export type GoogleWorkspaceProviderGroupRequestSchema =
  typeof GoogleWorkspaceProviderGroupRequestSchema.infer

export const GoogleWorkspaceProviderMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('GoogleWorkspaceProviderMapping Serializer')

export type GoogleWorkspaceProviderMappingSchema = typeof GoogleWorkspaceProviderMappingSchema.infer

export const GoogleWorkspaceProviderMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('GoogleWorkspaceProviderMapping Serializer')

export type GoogleWorkspaceProviderMappingRequestSchema =
  typeof GoogleWorkspaceProviderMappingRequestSchema.infer

export const GoogleWorkspaceProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  delegated_subject: type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
  credentials: type({ '[string]': 'unknown' }),
  'scopes?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'exclude_users_service_account?': 'boolean',
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'user_delete_action?': OutgoingSyncDeleteActionSchema,
  'group_delete_action?': OutgoingSyncDeleteActionSchema,
  default_group_email_domain: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'sync_page_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timeout for synchronization of a single page'),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
}).describe('GoogleWorkspaceProvider Serializer')

export type GoogleWorkspaceProviderRequestSchema = typeof GoogleWorkspaceProviderRequestSchema.infer

export const GoogleWorkspaceProviderUserSchema = type({
  id: 'string.uuid',
  google_id: 'string',
  user: 'number.integer',
  user_obj: PartialUserSchema,
  provider: 'number.integer',
  attributes: type({ '[string]': 'unknown' }),
}).describe('GoogleWorkspaceProviderUser Serializer')

export type GoogleWorkspaceProviderUserSchema = typeof GoogleWorkspaceProviderUserSchema.infer

export const GoogleWorkspaceProviderUserRequestSchema = type({
  google_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  user: 'number.integer',
  provider: 'number.integer',
}).describe('GoogleWorkspaceProviderUser Serializer')

export type GoogleWorkspaceProviderUserRequestSchema =
  typeof GoogleWorkspaceProviderUserRequestSchema.infer

export const GrantRequestCreateRequestSchema = type({
  pbms: 'string.uuid[]',
  'expiry?': type('string').describe(
    "Optional override for how long the grant should last once approved. Clamped to the granting rule binding(s)' expiry_granted_max.",
  ),
}).describe("Base serializer class which doesn't implement create/update methods")

export type GrantRequestCreateRequestSchema = typeof GrantRequestCreateRequestSchema.infer

export const GrantTypeEnumSchema = type(
  "'authorization_code' | 'implicit' | 'hybrid' | 'refresh_token' | 'client_credentials' | 'password' | 'urn:ietf:params:oauth:grant-type:device_code' | 'urn:ietf:params:oauth:grant-type:token-exchange'",
)

export type GrantTypeEnumSchema = typeof GrantTypeEnumSchema.infer

export const RelatedGroupSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
  'attributes?': type({ '[string]': 'unknown' }),
  group_uuid: 'string.uuid',
}).describe('Stripped down group serializer to show relevant children/parents for groups')

export type RelatedGroupSchema = typeof RelatedGroupSchema.infer

export const GroupSchema = type({
  pk: 'string.uuid',
  num_pk: 'number.integer',
  name: 'string',
  'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
  'parents?': 'string.uuid[]',
  parents_obj: type(type(RelatedGroupSchema).array()).or('null'),
  'users?': 'number.integer[]',
  users_obj: type(type(PartialUserSchema).array()).or('null'),
  'attributes?': type({ '[string]': 'unknown' }),
  'roles?': 'string.uuid[]',
  roles_obj: type(RoleSchema).array(),
  inherited_roles_obj: type(type(RoleSchema).array()).or('null'),
  children: 'string.uuid[]',
  children_obj: type(type(RelatedGroupSchema).array()).or('null'),
}).describe('Group Serializer')

export type GroupSchema = typeof GroupSchema.infer

export const UserMatchingModeEnumSchema = type(
  "'identifier' | 'email_link' | 'email_deny' | 'username_link' | 'username_deny'",
)

export type UserMatchingModeEnumSchema = typeof UserMatchingModeEnumSchema.infer

export const SourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: type('string | null').describe('Get the URL to the source icon'),
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
}).describe('Source Serializer')

export type SourceSchema = typeof SourceSchema.infer

export const GroupKerberosSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Group Source Connection')

export type GroupKerberosSourceConnectionSchema = typeof GroupKerberosSourceConnectionSchema.infer

export const GroupKerberosSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type GroupKerberosSourceConnectionRequestSchema =
  typeof GroupKerberosSourceConnectionRequestSchema.infer

export const GroupLDAPSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  group_obj: PartialGroupSchema,
}).describe('Group Source Connection')

export type GroupLDAPSourceConnectionSchema = typeof GroupLDAPSourceConnectionSchema.infer

export const GroupLDAPSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type GroupLDAPSourceConnectionRequestSchema =
  typeof GroupLDAPSourceConnectionRequestSchema.infer

export const GroupMatchingModeEnumSchema = type("'identifier' | 'name_link' | 'name_deny'")

export type GroupMatchingModeEnumSchema = typeof GroupMatchingModeEnumSchema.infer

export const GroupOAuthSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Group Source Connection')

export type GroupOAuthSourceConnectionSchema = typeof GroupOAuthSourceConnectionSchema.infer

export const GroupOAuthSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type GroupOAuthSourceConnectionRequestSchema =
  typeof GroupOAuthSourceConnectionRequestSchema.infer

export const GroupPlexSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Group Source Connection')

export type GroupPlexSourceConnectionSchema = typeof GroupPlexSourceConnectionSchema.infer

export const GroupPlexSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type GroupPlexSourceConnectionRequestSchema =
  typeof GroupPlexSourceConnectionRequestSchema.infer

export const GroupRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
  'parents?': 'string.uuid[]',
  'users?': 'number.integer[]',
  'attributes?': type({ '[string]': 'unknown' }),
  'roles?': 'string.uuid[]',
}).describe('Group Serializer')

export type GroupRequestSchema = typeof GroupRequestSchema.infer

export const GroupSAMLSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Group Source Connection')

export type GroupSAMLSourceConnectionSchema = typeof GroupSAMLSourceConnectionSchema.infer

export const GroupSAMLSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type GroupSAMLSourceConnectionRequestSchema =
  typeof GroupSAMLSourceConnectionRequestSchema.infer

export const GroupSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Group Source Connection')

export type GroupSourceConnectionSchema = typeof GroupSourceConnectionSchema.infer

export const GroupSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type GroupSourceConnectionRequestSchema = typeof GroupSourceConnectionRequestSchema.infer

export const GroupTelegramSourceConnectionSchema = type({
  pk: 'number.integer',
  group: 'string.uuid',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Group Source Connection')

export type GroupTelegramSourceConnectionSchema = typeof GroupTelegramSourceConnectionSchema.infer

export const GroupTelegramSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type GroupTelegramSourceConnectionRequestSchema =
  typeof GroupTelegramSourceConnectionRequestSchema.infer

export const UserFieldsEnumSchema = type("'email' | 'username' | 'upn'")

export type UserFieldsEnumSchema = typeof UserFieldsEnumSchema.infer

export const IdentificationStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'user_fields?': type(UserFieldsEnumSchema)
    .array()
    .describe(
      'Fields of the user object to match against. (Hold shift to select multiple options)',
    ),
  'password_stage?': type('string.uuid | null').describe(
    'When set, shows a password field, instead of showing the password field as separate step.',
  ),
  'captcha_stage?': type('string.uuid | null').describe(
    'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
  ),
  'case_insensitive_matching?': type('boolean').describe(
    'When enabled, user fields are matched regardless of their casing.',
  ),
  'show_matched_user?': type('boolean').describe(
    "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
  ),
  'enrollment_flow?': type('string.uuid | null').describe(
    'Optional enrollment flow, which is linked at the bottom of the page.',
  ),
  'recovery_flow?': type('string.uuid | null').describe(
    'Optional recovery flow, which is linked at the bottom of the page.',
  ),
  'passwordless_flow?': type('string.uuid | null').describe(
    'Optional passwordless flow, which is linked at the bottom of the page.',
  ),
  'sources?': type('string.uuid[]').describe('Specify which sources should be shown.'),
  'show_source_labels?': 'boolean',
  'pretend_user_exists?': type('boolean').describe(
    'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
  ),
  'enable_remember_me?': type('boolean').describe(
    "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
  ),
  'webauthn_stage?': type('string.uuid | null').describe(
    'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
  ),
}).describe('IdentificationStage Serializer')

export type IdentificationStageSchema = typeof IdentificationStageSchema.infer

export const IdentificationStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user_fields?': type(UserFieldsEnumSchema)
    .array()
    .describe(
      'Fields of the user object to match against. (Hold shift to select multiple options)',
    ),
  'password_stage?': type('string.uuid | null').describe(
    'When set, shows a password field, instead of showing the password field as separate step.',
  ),
  'captcha_stage?': type('string.uuid | null').describe(
    'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
  ),
  'case_insensitive_matching?': type('boolean').describe(
    'When enabled, user fields are matched regardless of their casing.',
  ),
  'show_matched_user?': type('boolean').describe(
    "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
  ),
  'enrollment_flow?': type('string.uuid | null').describe(
    'Optional enrollment flow, which is linked at the bottom of the page.',
  ),
  'recovery_flow?': type('string.uuid | null').describe(
    'Optional recovery flow, which is linked at the bottom of the page.',
  ),
  'passwordless_flow?': type('string.uuid | null').describe(
    'Optional passwordless flow, which is linked at the bottom of the page.',
  ),
  'sources?': type('string.uuid[]').describe('Specify which sources should be shown.'),
  'show_source_labels?': 'boolean',
  'pretend_user_exists?': type('boolean').describe(
    'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
  ),
  'enable_remember_me?': type('boolean').describe(
    "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
  ),
  'webauthn_stage?': type('string.uuid | null').describe(
    'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
  ),
}).describe('IdentificationStage Serializer')

export type IdentificationStageRequestSchema = typeof IdentificationStageRequestSchema.infer

export const ImpersonationRequestSchema = type({
  reason: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type ImpersonationRequestSchema = typeof ImpersonationRequestSchema.infer

export const PermissionSchema = type({
  id: 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  codename: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  model: 'string',
  app_label: 'string',
  app_label_verbose: type('string').describe('Human-readable app label'),
  model_verbose: type('string').describe('Human-readable model name'),
}).describe('Global permission')

export type PermissionSchema = typeof PermissionSchema.infer

export const InitialPermissionsSchema = type({
  pk: 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
  ),
  role: 'string.uuid',
  'permissions?': 'number.integer[]',
  permissions_obj: type(PermissionSchema).array(),
}).describe('InitialPermissions serializer')

export type InitialPermissionsSchema = typeof InitialPermissionsSchema.infer

export const InitialPermissionsRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  role: 'string.uuid',
  'permissions?': 'number.integer[]',
}).describe('InitialPermissions serializer')

export type InitialPermissionsRequestSchema = typeof InitialPermissionsRequestSchema.infer

export const InstallIDSchema = type({ install_id: 'string' })

export type InstallIDSchema = typeof InstallIDSchema.infer

export const IntentEnumSchema = type("'verification' | 'api' | 'recovery' | 'app_password'")

export type IntentEnumSchema = typeof IntentEnumSchema.infer

export const InvitationSchema = type({
  pk: 'string.uuid',
  name: type('string').and(/^[-a-zA-Z0-9_]+$/),
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'fixed_data?': type({ '[string]': 'unknown' }),
  created_by: PartialUserSchema,
  'single_use?': type('boolean').describe(
    'When enabled, the invitation will be deleted after usage.',
  ),
  'flow?': type('string.uuid | null').describe(
    'When set, only the configured flow can use this invitation.',
  ),
  flow_obj: FlowSchema,
}).describe('Invitation Serializer')

export type InvitationSchema = typeof InvitationSchema.infer

export const InvitationRequestSchema = type({
  name: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'fixed_data?': type({ '[string]': 'unknown' }),
  'single_use?': type('boolean').describe(
    'When enabled, the invitation will be deleted after usage.',
  ),
  'flow?': type('string.uuid | null').describe(
    'When set, only the configured flow can use this invitation.',
  ),
}).describe('Invitation Serializer')

export type InvitationRequestSchema = typeof InvitationRequestSchema.infer

export const InvitationSendEmailRequestSchema = type({
  email_addresses: 'unknown[]',
  'cc_addresses?': 'unknown[]',
  'bcc_addresses?': 'unknown[]',
  'template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Serializer for sending invitation emails')

export type InvitationSendEmailRequestSchema = typeof InvitationSendEmailRequestSchema.infer

export const InvitationStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'continue_flow_without_invitation?': type('boolean').describe(
    'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
  ),
}).describe('InvitationStage Serializer')

export type InvitationStageSchema = typeof InvitationStageSchema.infer

export const InvitationStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'continue_flow_without_invitation?': type('boolean').describe(
    'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
  ),
}).describe('InvitationStage Serializer')

export type InvitationStageRequestSchema = typeof InvitationStageRequestSchema.infer

export const IssuerModeEnumSchema = type("'global' | 'per_provider'")

export type IssuerModeEnumSchema = typeof IssuerModeEnumSchema.infer

export const KadminTypeEnumSchema = type("'MIT' | 'Heimdal'")

export type KadminTypeEnumSchema = typeof KadminTypeEnumSchema.infer

export const SyncOutgoingTriggerModeEnumSchema = type("'none' | 'immediate' | 'deferred_end'")

export type SyncOutgoingTriggerModeEnumSchema = typeof SyncOutgoingTriggerModeEnumSchema.infer

export const KerberosSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: 'string',
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  realm: type('string').describe('Kerberos realm'),
  'krb5_conf?': type('string').describe('Custom krb5.conf to use. Uses the system one by default'),
  'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type'),
  'sync_users?': type('boolean').describe('Sync users from Kerberos into authentik'),
  'sync_users_password?': type('boolean').describe(
    'When a user changes their password, sync it back to Kerberos',
  ),
  'sync_principal?': type('string').describe('Principal to authenticate to kadmin for sync.'),
  connectivity: type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Get cached source connectivity'),
  'spnego_server_name?': type('string').describe(
    'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
  ),
  'password_login_update_internal_password?': type('boolean').describe(
    'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
  ),
  'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
    'When to trigger sync for outgoing providers',
  ),
}).describe('Kerberos Source Serializer')

export type KerberosSourceSchema = typeof KerberosSourceSchema.infer

export const KerberosSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('Kerberos PropertyMapping Serializer')

export type KerberosSourcePropertyMappingSchema = typeof KerberosSourcePropertyMappingSchema.infer

export const KerberosSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Kerberos PropertyMapping Serializer')

export type KerberosSourcePropertyMappingRequestSchema =
  typeof KerberosSourcePropertyMappingRequestSchema.infer

export const KerberosSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  realm: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Kerberos realm'),
  'krb5_conf?': type('string').describe('Custom krb5.conf to use. Uses the system one by default'),
  'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type'),
  'sync_users?': type('boolean').describe('Sync users from Kerberos into authentik'),
  'sync_users_password?': type('boolean').describe(
    'When a user changes their password, sync it back to Kerberos',
  ),
  'sync_principal?': type('string').describe('Principal to authenticate to kadmin for sync.'),
  'sync_password?': type('string').describe('Password to authenticate to kadmin for sync'),
  'sync_keytab?': type('string').describe(
    'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
  ),
  'sync_ccache?': type('string').describe(
    'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
  ),
  'spnego_server_name?': type('string').describe(
    'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
  ),
  'spnego_keytab?': type('string').describe(
    'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
  ),
  'spnego_ccache?': type('string').describe(
    'Credential cache to use for SPNEGO in form type:residual',
  ),
  'password_login_update_internal_password?': type('boolean').describe(
    'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
  ),
  'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
    'When to trigger sync for outgoing providers',
  ),
}).describe('Kerberos Source Serializer')

export type KerberosSourceRequestSchema = typeof KerberosSourceRequestSchema.infer

export const KeyTypeEnumSchema = type(
  "'dsa' | 'ec' | 'ed25519' | 'ed448' | 'mldsa44' | 'mldsa65' | 'mldsa87' | 'rsa'",
)

export type KeyTypeEnumSchema = typeof KeyTypeEnumSchema.infer

export const KubernetesServiceConnectionSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  component: 'string',
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'kubeconfig?': type({ '[string]': 'unknown' }).describe(
    'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
  ),
  'verify_ssl?': type('boolean').describe('Verify SSL Certificates of the Kubernetes API endpoint'),
}).describe('KubernetesServiceConnection Serializer')

export type KubernetesServiceConnectionSchema = typeof KubernetesServiceConnectionSchema.infer

export const KubernetesServiceConnectionRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  'kubeconfig?': type({ '[string]': 'unknown' }).describe(
    'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
  ),
  'verify_ssl?': type('boolean').describe('Verify SSL Certificates of the Kubernetes API endpoint'),
}).describe('KubernetesServiceConnection Serializer')

export type KubernetesServiceConnectionRequestSchema =
  typeof KubernetesServiceConnectionRequestSchema.infer

export const LDAPAPIAccessModeSchema = type("'direct' | 'cached'")

export type LDAPAPIAccessModeSchema = typeof LDAPAPIAccessModeSchema.infer

export const PolicyTestResultSchema = type({
  passing: 'boolean',
  messages: 'string[]',
  log_messages: type(LogEventSchema).array(),
}).describe('result of a policy test')

export type PolicyTestResultSchema = typeof PolicyTestResultSchema.infer

export const LDAPCheckAccessSchema = type({
  'has_search_permission?': 'boolean',
  access: PolicyTestResultSchema,
}).describe("Base serializer class which doesn't implement create/update methods")

export type LDAPCheckAccessSchema = typeof LDAPCheckAccessSchema.infer

export const LDAPDebugSchema = type({
  user: type(type({ '[string]': 'unknown' })).array(),
  group: type(type({ '[string]': 'unknown' })).array(),
  membership: type(type({ '[string]': 'unknown' })).array(),
})

export type LDAPDebugSchema = typeof LDAPDebugSchema.infer

export const LDAPOutpostConfigSchema = type({
  pk: 'number.integer',
  name: 'string',
  'base_dn?': type('string').describe('DN under which objects are accessible.'),
  bind_flow_slug: 'string',
  unbind_flow_slug: type('string | null').describe(
    "Get slug for unbind flow, defaulting to brand's default flow.",
  ),
  application_slug: type('string').describe(
    'Prioritize backchannel slug over direct application slug',
  ),
  'certificate?': 'string.uuid | null',
  'tls_server_name?': 'string',
  'uid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
  ),
  'gid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
  ),
  'search_mode?': LDAPAPIAccessModeSchema,
  'bind_mode?': LDAPAPIAccessModeSchema,
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
}).describe('LDAPProvider Serializer')

export type LDAPOutpostConfigSchema = typeof LDAPOutpostConfigSchema.infer

export const LDAPProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'base_dn?': type('string').describe('DN under which objects are accessible.'),
  'certificate?': 'string.uuid | null',
  'tls_server_name?': 'string',
  'uid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
  ),
  'gid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
  ),
  outpost_set: 'string[]',
  'search_mode?': LDAPAPIAccessModeSchema,
  'bind_mode?': LDAPAPIAccessModeSchema,
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
}).describe('LDAPProvider Serializer')

export type LDAPProviderSchema = typeof LDAPProviderSchema.infer

export const LDAPProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  'base_dn?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('DN under which objects are accessible.'),
  'certificate?': 'string.uuid | null',
  'tls_server_name?': 'string',
  'uid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
  ),
  'gid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
  ),
  'search_mode?': LDAPAPIAccessModeSchema,
  'bind_mode?': LDAPAPIAccessModeSchema,
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
}).describe('LDAPProvider Serializer')

export type LDAPProviderRequestSchema = typeof LDAPProviderRequestSchema.infer

export const ServiceBindMethodEnumSchema = type("'simple' | 'sasl_external'")

export type ServiceBindMethodEnumSchema = typeof ServiceBindMethodEnumSchema.infer

export const LDAPSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: 'string',
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  server_uri: 'string.url',
  'peer_certificate?': type('string.uuid | null').describe(
    "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
  ),
  'client_certificate?': type('string.uuid | null').describe(
    "Client certificate to authenticate against the LDAP Server's Certificate.",
  ),
  'bind_cn?': 'string',
  'service_bind_method?': ServiceBindMethodEnumSchema.describe(
    'Authentication method used for LDAP synchronization and writeback.',
  ),
  'start_tls?': 'boolean',
  'sni?': 'boolean',
  base_dn: 'string',
  'additional_user_dn?': type('string').describe('Prepended to Base DN for User-queries.'),
  'additional_group_dn?': type('string').describe('Prepended to Base DN for Group-queries.'),
  'user_object_filter?': type('string').describe(
    'Consider Objects matching this filter to be Users.',
  ),
  'group_object_filter?': type('string').describe(
    'Consider Objects matching this filter to be Groups.',
  ),
  'group_membership_field?': type('string').describe('Field which contains members of a group.'),
  'user_membership_attribute?': type('string').describe(
    'Attribute which matches the value of `group_membership_field`.',
  ),
  'object_uniqueness_field?': type('string').describe('Field which contains a unique Identifier.'),
  'password_login_update_internal_password?': type('boolean').describe(
    'Update internal authentik password when login succeeds with LDAP',
  ),
  'sync_users?': 'boolean',
  'sync_users_password?': type('boolean').describe(
    'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
  ),
  'sync_groups?': 'boolean',
  'sync_parent_group?': 'string.uuid | null',
  connectivity: type(type({ '[string]': type({ '[string]': 'string' }) }))
    .or('null')
    .describe('Get cached source connectivity'),
  'lookup_groups_from_user?': type('boolean').describe(
    'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
  ),
  'delete_not_found_objects?': type('boolean').describe(
    'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
  ),
  'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
    'When to trigger sync for outgoing providers',
  ),
  'sync_group_hierarchy?': type('boolean').describe(
    'Sync group parentage/hierarchy from LDAP directories.',
  ),
}).describe('LDAP Source Serializer')

export type LDAPSourceSchema = typeof LDAPSourceSchema.infer

export const LDAPSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('LDAP PropertyMapping Serializer')

export type LDAPSourcePropertyMappingSchema = typeof LDAPSourcePropertyMappingSchema.infer

export const LDAPSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('LDAP PropertyMapping Serializer')

export type LDAPSourcePropertyMappingRequestSchema =
  typeof LDAPSourcePropertyMappingRequestSchema.infer

export const LDAPSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  server_uri: type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'peer_certificate?': type('string.uuid | null').describe(
    "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
  ),
  'client_certificate?': type('string.uuid | null').describe(
    "Client certificate to authenticate against the LDAP Server's Certificate.",
  ),
  'bind_cn?': 'string',
  'bind_password?': 'string',
  'service_bind_method?': ServiceBindMethodEnumSchema.describe(
    'Authentication method used for LDAP synchronization and writeback.',
  ),
  'start_tls?': 'boolean',
  'sni?': 'boolean',
  base_dn: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'additional_user_dn?': type('string').describe('Prepended to Base DN for User-queries.'),
  'additional_group_dn?': type('string').describe('Prepended to Base DN for Group-queries.'),
  'user_object_filter?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Consider Objects matching this filter to be Users.'),
  'group_object_filter?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Consider Objects matching this filter to be Groups.'),
  'group_membership_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field which contains members of a group.'),
  'user_membership_attribute?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Attribute which matches the value of `group_membership_field`.'),
  'object_uniqueness_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field which contains a unique Identifier.'),
  'password_login_update_internal_password?': type('boolean').describe(
    'Update internal authentik password when login succeeds with LDAP',
  ),
  'sync_users?': 'boolean',
  'sync_users_password?': type('boolean').describe(
    'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
  ),
  'sync_groups?': 'boolean',
  'sync_parent_group?': 'string.uuid | null',
  'lookup_groups_from_user?': type('boolean').describe(
    'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
  ),
  'delete_not_found_objects?': type('boolean').describe(
    'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
  ),
  'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
    'When to trigger sync for outgoing providers',
  ),
  'sync_group_hierarchy?': type('boolean').describe(
    'Sync group parentage/hierarchy from LDAP directories.',
  ),
}).describe('LDAP Source Serializer')

export type LDAPSourceRequestSchema = typeof LDAPSourceRequestSchema.infer

export const LangEnumSchema = type.enumerated(
  'af',
  'ar',
  'ar-dz',
  'ast',
  'az',
  'be',
  'bg',
  'bn',
  'br',
  'bs',
  'ca',
  'ckb',
  'cs',
  'cy',
  'da',
  'de',
  'dsb',
  'el',
  'en',
  'en-au',
  'en-gb',
  'eo',
  'es',
  'es-ar',
  'es-co',
  'es-mx',
  'es-ni',
  'es-ve',
  'et',
  'eu',
  'fa',
  'fi',
  'fr',
  'fy',
  'ga',
  'gd',
  'gl',
  'he',
  'hi',
  'hr',
  'hsb',
  'hu',
  'hy',
  'ia',
  'id',
  'ig',
  'io',
  'is',
  'it',
  'ja',
  'ka',
  'kab',
  'kk',
  'km',
  'kn',
  'ko',
  'ky',
  'lb',
  'lt',
  'lv',
  'mk',
  'ml',
  'mn',
  'mr',
  'ms',
  'my',
  'nb',
  'ne',
  'nl',
  'nn',
  'os',
  'pa',
  'pl',
  'pt',
  'pt-br',
  'ro',
  'ru',
  'sk',
  'sl',
  'sq',
  'sr',
  'sr-latn',
  'sv',
  'sw',
  'ta',
  'te',
  'tg',
  'th',
  'tk',
  'tr',
  'tt',
  'udm',
  'ug',
  'uk',
  'ur',
  'uz',
  'vi',
  'zh-hans',
  'zh-hant',
)

export type LangEnumSchema = typeof LangEnumSchema.infer

export const LastTaskStatusEnumSchema = type(
  "'waiting_for_dependencies' | 'queued' | 'consumed' | 'preprocess' | 'running' | 'postprocess' | 'rejected' | 'done' | 'info' | 'warning' | 'error'",
)

export type LastTaskStatusEnumSchema = typeof LastTaskStatusEnumSchema.infer

export const LicenseSchema = type({
  license_uuid: 'string.uuid',
  name: 'string',
  key: 'string',
  expiry: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  internal_users: 'number.integer',
  external_users: 'number.integer',
}).describe('License Serializer')

export type LicenseSchema = typeof LicenseSchema.infer

export const LicenseFlagsEnumSchema = type("'trial' | 'non_production'")

export type LicenseFlagsEnumSchema = typeof LicenseFlagsEnumSchema.infer

export const LicenseRequestSchema = type({
  key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('License Serializer')

export type LicenseRequestSchema = typeof LicenseRequestSchema.infer

export const LicenseSummaryStatusEnumSchema = type(
  "'unlicensed' | 'valid' | 'expired' | 'expiry_soon' | 'limit_exceeded_admin' | 'limit_exceeded_user' | 'read_only'",
)

export type LicenseSummaryStatusEnumSchema = typeof LicenseSummaryStatusEnumSchema.infer

export const LicenseSummarySchema = type({
  internal_users: 'number.integer',
  external_users: 'number.integer',
  status: LicenseSummaryStatusEnumSchema,
  latest_valid: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  license_flags: type(LicenseFlagsEnumSchema).array(),
}).describe('Serializer for license status')

export type LicenseSummarySchema = typeof LicenseSummarySchema.infer

export const LicenseUserCountRangeSchema = type({
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  interval: 'string | null',
  internal_users_added: 'number.integer',
  external_users_added: 'number.integer',
}).describe('Counts of active users added within a date range.')

export type LicenseUserCountRangeSchema = typeof LicenseUserCountRangeSchema.infer

export const LicenseUserCountsSchema = type({
  active_internal_users: 'number.integer',
  active_external_users: 'number.integer',
  ranges: type(LicenseUserCountRangeSchema).array(),
}).describe('Current active user totals and counts for requested date ranges.')

export type LicenseUserCountsSchema = typeof LicenseUserCountsSchema.infer

export const LifecycleIterationStateEnumSchema = type(
  "'REVIEWED' | 'PENDING' | 'OVERDUE' | 'CANCELED'",
)

export type LifecycleIterationStateEnumSchema = typeof LifecycleIterationStateEnumSchema.infer

export const ReviewSchema = type({
  id: 'string.uuid',
  iteration: 'string.uuid',
  reviewer: PartialUserSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'note?': 'string | null',
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type ReviewSchema = typeof ReviewSchema.infer

export const RelatedRuleSchema = type({
  'id?': 'string.uuid',
  name: 'string',
  reviewer_groups: type(PartialGroupSchema).array(),
  min_reviewers: 'number.integer',
  reviewers: type(PartialUserSchema).array(),
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type RelatedRuleSchema = typeof RelatedRuleSchema.infer

export const LifecycleIterationSchema = type({
  id: 'string.uuid',
  content_type: ContentTypeEnumSchema,
  object_id: 'string',
  object_verbose: 'string',
  object_admin_url: 'string',
  state: LifecycleIterationStateEnumSchema,
  opened_on: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  grace_period_end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  next_review_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  reviews: type(ReviewSchema).array(),
  rule: RelatedRuleSchema,
  user_can_review: 'boolean',
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type LifecycleIterationSchema = typeof LifecycleIterationSchema.infer

export const LifecycleIterationRequestSchema = type({
  content_type: ContentTypeEnumSchema,
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type LifecycleIterationRequestSchema = typeof LifecycleIterationRequestSchema.infer

export const LifecycleRuleSchema = type({
  id: 'string.uuid',
  name: 'string',
  content_type: ContentTypeEnumSchema,
  'object_id?': 'string | null',
  'interval?': 'string',
  'grace_period?': 'string',
  'reviewer_groups?': 'string.uuid[]',
  reviewer_groups_obj: type(PartialGroupSchema).array(),
  'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
  'min_reviewers_is_per_group?': 'boolean',
  reviewers: 'string.uuid[]',
  reviewers_obj: type(PartialUserSchema).array(),
  'notification_transports?': type('string.uuid[]').describe(
    'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  target_verbose: 'string',
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type LifecycleRuleSchema = typeof LifecycleRuleSchema.infer

export const LifecycleRuleRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  content_type: ContentTypeEnumSchema,
  'object_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'interval?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'grace_period?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'reviewer_groups?': 'string.uuid[]',
  'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
  'min_reviewers_is_per_group?': 'boolean',
  reviewers: 'string.uuid[]',
  'notification_transports?': type('string.uuid[]').describe(
    'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
  ),
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type LifecycleRuleRequestSchema = typeof LifecycleRuleRequestSchema.infer

export const LinkSchema = type({ link: 'string' }).describe('Returns a single link')

export type LinkSchema = typeof LinkSchema.infer

export const MDMConfigRequestSchema = type({
  platform: DeviceFactsOSFamilySchema,
  enrollment_token: 'string.uuid',
}).describe("Base serializer class which doesn't implement create/update methods")

export type MDMConfigRequestSchema = typeof MDMConfigRequestSchema.infer

export const MDMConfigResponseSchema = type({
  config: 'string',
  mime_type: 'string',
  filename: 'string',
}).describe("Base serializer class which doesn't implement create/update methods")

export type MDMConfigResponseSchema = typeof MDMConfigResponseSchema.infer

export const MatchingModeEnumSchema = type("'strict' | 'regex'")

export type MatchingModeEnumSchema = typeof MatchingModeEnumSchema.infer

export const MicrosoftEntraProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  client_id: 'string',
  tenant_id: 'string',
  'exclude_users_service_account?': 'boolean',
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'user_delete_action?': OutgoingSyncDeleteActionSchema,
  'group_delete_action?': OutgoingSyncDeleteActionSchema,
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
  'sync_page_timeout?': type('string').describe('Timeout for synchronization of a single page'),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
}).describe('MicrosoftEntraProvider Serializer')

export type MicrosoftEntraProviderSchema = typeof MicrosoftEntraProviderSchema.infer

export const MicrosoftEntraProviderGroupSchema = type({
  id: 'string.uuid',
  microsoft_id: 'string',
  group: 'string.uuid',
  group_obj: PartialGroupSchema,
  provider: 'number.integer',
  attributes: type({ '[string]': 'unknown' }),
}).describe('MicrosoftEntraProviderGroup Serializer')

export type MicrosoftEntraProviderGroupSchema = typeof MicrosoftEntraProviderGroupSchema.infer

export const MicrosoftEntraProviderGroupRequestSchema = type({
  microsoft_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  group: 'string.uuid',
  provider: 'number.integer',
}).describe('MicrosoftEntraProviderGroup Serializer')

export type MicrosoftEntraProviderGroupRequestSchema =
  typeof MicrosoftEntraProviderGroupRequestSchema.infer

export const MicrosoftEntraProviderMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('MicrosoftEntraProviderMapping Serializer')

export type MicrosoftEntraProviderMappingSchema = typeof MicrosoftEntraProviderMappingSchema.infer

export const MicrosoftEntraProviderMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('MicrosoftEntraProviderMapping Serializer')

export type MicrosoftEntraProviderMappingRequestSchema =
  typeof MicrosoftEntraProviderMappingRequestSchema.infer

export const MicrosoftEntraProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  client_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  client_secret: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  tenant_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'exclude_users_service_account?': 'boolean',
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'user_delete_action?': OutgoingSyncDeleteActionSchema,
  'group_delete_action?': OutgoingSyncDeleteActionSchema,
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
  'sync_page_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timeout for synchronization of a single page'),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
}).describe('MicrosoftEntraProvider Serializer')

export type MicrosoftEntraProviderRequestSchema = typeof MicrosoftEntraProviderRequestSchema.infer

export const MicrosoftEntraProviderUserSchema = type({
  id: 'string.uuid',
  microsoft_id: 'string',
  user: 'number.integer',
  user_obj: PartialUserSchema,
  provider: 'number.integer',
  attributes: type({ '[string]': 'unknown' }),
}).describe('MicrosoftEntraProviderUser Serializer')

export type MicrosoftEntraProviderUserSchema = typeof MicrosoftEntraProviderUserSchema.infer

export const MicrosoftEntraProviderUserRequestSchema = type({
  microsoft_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  user: 'number.integer',
  provider: 'number.integer',
}).describe('MicrosoftEntraProviderUser Serializer')

export type MicrosoftEntraProviderUserRequestSchema =
  typeof MicrosoftEntraProviderUserRequestSchema.infer

export const MicrosoftIntuneConnectorSchema = type({
  'connector_uuid?': 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  client_id: 'string',
  tenant_id: 'string',
  'certificate_authorities?': type('string.uuid[]').describe(
    'Certificate authorities which issue device certificates via Intune (Cloud PKI, SCEP or PKCS profiles), used by the endpoint stage to validate certificates. This option has a higher priority than the `client_certificate` option on `Brand`.',
  ),
}).describe('MicrosoftIntuneConnector Serializer')

export type MicrosoftIntuneConnectorSchema = typeof MicrosoftIntuneConnectorSchema.infer

export const MicrosoftIntuneConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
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
}).describe('MicrosoftIntuneConnector Serializer')

export type MicrosoftIntuneConnectorRequestSchema =
  typeof MicrosoftIntuneConnectorRequestSchema.infer

export const UserAttributeEnumSchema = type("'username' | 'email'")

export type UserAttributeEnumSchema = typeof UserAttributeEnumSchema.infer

export const MutualTLSStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  mode: StageModeEnumSchema,
  'certificate_authorities?': type('string.uuid[]').describe(
    'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
  ),
  cert_attribute: CertAttributeEnumSchema,
  user_attribute: UserAttributeEnumSchema,
}).describe('MutualTLSStage Serializer')

export type MutualTLSStageSchema = typeof MutualTLSStageSchema.infer

export const MutualTLSStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  mode: StageModeEnumSchema,
  'certificate_authorities?': type('string.uuid[]').describe(
    'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
  ),
  cert_attribute: CertAttributeEnumSchema,
  user_attribute: UserAttributeEnumSchema,
}).describe('MutualTLSStage Serializer')

export type MutualTLSStageRequestSchema = typeof MutualTLSStageRequestSchema.infer

export const NetworkBindingEnumSchema = type(
  "'no_binding' | 'bind_asn' | 'bind_asn_network' | 'bind_asn_network_ip'",
)

export type NetworkBindingEnumSchema = typeof NetworkBindingEnumSchema.infer

export const SeverityEnumSchema = type("'notice' | 'warning' | 'alert'")

export type SeverityEnumSchema = typeof SeverityEnumSchema.infer

export const NotificationSchema = type({
  pk: 'string.uuid',
  severity: SeverityEnumSchema,
  body: 'string',
  'hyperlink?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'hyperlink_label?': 'string | null',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'event?': EventSchema,
  'seen?': 'boolean',
}).describe('Notification Serializer')

export type NotificationSchema = typeof NotificationSchema.infer

export const NotificationModeEnumSchema = type("'all' | 'direct' | 'random_min_reviewers'")

export type NotificationModeEnumSchema = typeof NotificationModeEnumSchema.infer

export const NotificationRequestSchema = type({
  'hyperlink?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'hyperlink_label?': 'string | null',
  'event?': EventRequestSchema,
  'seen?': 'boolean',
}).describe('Notification Serializer')

export type NotificationRequestSchema = typeof NotificationRequestSchema.infer

export const NotificationRuleSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'transports?': type('string.uuid[]').describe(
    'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  'severity?': SeverityEnumSchema.describe(
    'Controls which severity level the created notifications will have.',
  ),
  'destination_group?': type('string.uuid | null').describe(
    "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
  ),
  destination_group_obj: type(GroupSchema).or('null'),
  'destination_event_user?': type('boolean').describe(
    'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
  ),
}).describe('NotificationRule Serializer')

export type NotificationRuleSchema = typeof NotificationRuleSchema.infer

export const NotificationRuleRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'transports?': type('string.uuid[]').describe(
    'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  'severity?': SeverityEnumSchema.describe(
    'Controls which severity level the created notifications will have.',
  ),
  'destination_group?': type('string.uuid | null').describe(
    "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
  ),
  'destination_event_user?': type('boolean').describe(
    'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
  ),
}).describe('NotificationRule Serializer')

export type NotificationRuleRequestSchema = typeof NotificationRuleRequestSchema.infer

export const TransportModeEnumSchema = type("'local' | 'webhook' | 'webhook_slack' | 'email'")

export type TransportModeEnumSchema = typeof TransportModeEnumSchema.infer

export const NotificationTransportSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'mode?': TransportModeEnumSchema,
  mode_verbose: type('string').describe('Return selected mode with a UI Label'),
  'webhook_url?': 'string.url',
  'webhook_ca?': type('string.uuid | null').describe(
    'When set, the selected certificate is used to validate the certificate of the webhook server.',
  ),
  'webhook_mapping_body?': type('string.uuid | null').describe(
    'Customize the body of the request. Mapping should return data that is JSON-serializable.',
  ),
  'webhook_mapping_headers?': type('string.uuid | null').describe(
    'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
  ),
  'email_subject_prefix?': 'string',
  'email_template?': 'string',
  'send_once?': type('boolean').describe(
    'Only send notification once, for example when sending a webhook into a chat channel.',
  ),
}).describe('NotificationTransport Serializer')

export type NotificationTransportSchema = typeof NotificationTransportSchema.infer

export const NotificationTransportRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'mode?': TransportModeEnumSchema,
  'webhook_url?': 'string.url',
  'webhook_ca?': type('string.uuid | null').describe(
    'When set, the selected certificate is used to validate the certificate of the webhook server.',
  ),
  'webhook_mapping_body?': type('string.uuid | null').describe(
    'Customize the body of the request. Mapping should return data that is JSON-serializable.',
  ),
  'webhook_mapping_headers?': type('string.uuid | null').describe(
    'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
  ),
  'email_subject_prefix?': 'string',
  'email_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'send_once?': type('boolean').describe(
    'Only send notification once, for example when sending a webhook into a chat channel.',
  ),
}).describe('NotificationTransport Serializer')

export type NotificationTransportRequestSchema = typeof NotificationTransportRequestSchema.infer

export const NotificationTransportTestSchema = type({ messages: 'string[]' }).describe(
  'Notification test serializer',
)

export type NotificationTransportTestSchema = typeof NotificationTransportTestSchema.infer

export const NotificationWebhookMappingSchema = type({
  pk: 'string.uuid',
  name: 'string',
  expression: 'string',
}).describe('NotificationWebhookMapping Serializer')

export type NotificationWebhookMappingSchema = typeof NotificationWebhookMappingSchema.infer

export const NotificationWebhookMappingRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('NotificationWebhookMapping Serializer')

export type NotificationWebhookMappingRequestSchema =
  typeof NotificationWebhookMappingRequestSchema.infer

export const OAuth2DynamicClientRegistrationSchema = type({
  pbm_uuid: 'string.uuid',
  provider: 'number.integer',
  'default_application_group?': type('string').describe(
    'Group to assign to automatically created applications.',
  ),
  'override_authorization_flow?': type('string.uuid | null').describe(
    'Authorization flow applied to dynamically registered clients.',
  ),
  'override_invalidation_flow?': 'string.uuid | null',
  'override_property_mappings?': type('string.uuid[]').describe(
    'Scope mappings applied to dynamically registered clients.',
  ),
  'access_token_validity?': type('string').describe(
    'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
  ),
  'refresh_token_validity?': type('string').describe(
    'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
  ),
  'allowed_grant_types?': type(GrantTypeEnumSchema)
    .array()
    .describe('If empty, all grant types are allowed.'),
  'policy_engine_mode?': PolicyEngineModeSchema,
}).describe('Serializer for OAuth2DynamicClientRegistration')

export type OAuth2DynamicClientRegistrationSchema =
  typeof OAuth2DynamicClientRegistrationSchema.infer

export const OAuth2DynamicClientRegistrationRequestSchema = type({
  provider: 'number.integer',
  'default_application_group?': type('string').describe(
    'Group to assign to automatically created applications.',
  ),
  'override_authorization_flow?': type('string.uuid | null').describe(
    'Authorization flow applied to dynamically registered clients.',
  ),
  'override_invalidation_flow?': 'string.uuid | null',
  'override_property_mappings?': type('string.uuid[]').describe(
    'Scope mappings applied to dynamically registered clients.',
  ),
  'access_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
    ),
  'allowed_grant_types?': type(GrantTypeEnumSchema)
    .array()
    .describe('If empty, all grant types are allowed.'),
  'policy_engine_mode?': PolicyEngineModeSchema,
}).describe('Serializer for OAuth2DynamicClientRegistration')

export type OAuth2DynamicClientRegistrationRequestSchema =
  typeof OAuth2DynamicClientRegistrationRequestSchema.infer

export const RedirectURITypeEnumSchema = type("'authorization' | 'logout'")

export type RedirectURITypeEnumSchema = typeof RedirectURITypeEnumSchema.infer

export const RedirectURISchema = type({
  matching_mode: MatchingModeEnumSchema,
  url: 'string',
  'redirect_uri_type?': RedirectURITypeEnumSchema,
}).describe('A single allowed redirect URI entry')

export type RedirectURISchema = typeof RedirectURISchema.infer

export const OAuth2ProviderLogoutMethodEnumSchema = type("'backchannel' | 'frontchannel'")

export type OAuth2ProviderLogoutMethodEnumSchema = typeof OAuth2ProviderLogoutMethodEnumSchema.infer

export const SubModeEnumSchema = type(
  "'hashed_user_id' | 'user_id' | 'user_uuid' | 'user_username' | 'user_email' | 'user_upn'",
)

export type SubModeEnumSchema = typeof SubModeEnumSchema.infer

export const OAuth2ProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'client_type?': ClientTypeEnumSchema.describe(
    'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
  ),
  'grant_types?': type(GrantTypeEnumSchema).array(),
  'client_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'access_code_validity?': type('string').describe(
    'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'access_token_validity?': type('string').describe(
    'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'refresh_token_validity?': type('string').describe(
    'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'refresh_token_threshold?': type('string').describe(
    'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
  ),
  'include_claims_in_id_token?': type('boolean').describe(
    "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
  ),
  'signing_key?': type('string.uuid | null').describe('Key used to sign the tokens.'),
  'encryption_key?': type('string.uuid | null').describe(
    'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
  ),
  redirect_uris: type(RedirectURISchema).array(),
  'logout_uri?': 'string.url',
  'logout_method?': OAuth2ProviderLogoutMethodEnumSchema.describe(
    'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
  ),
  'sub_mode?': SubModeEnumSchema.describe(
    'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
  ),
  'issuer_mode?': IssuerModeEnumSchema.describe(
    'Configure how the issuer field of the ID Token should be filled.',
  ),
  'jwt_federation_sources?': 'string.uuid[]',
  'jwt_federation_providers?': 'number.integer[]',
}).describe('OAuth2Provider Serializer')

export type OAuth2ProviderSchema = typeof OAuth2ProviderSchema.infer

export const RedirectURIRequestSchema = type({
  matching_mode: MatchingModeEnumSchema,
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'redirect_uri_type?': RedirectURITypeEnumSchema,
}).describe('A single allowed redirect URI entry')

export type RedirectURIRequestSchema = typeof RedirectURIRequestSchema.infer

export const OAuth2ProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  'client_type?': ClientTypeEnumSchema.describe(
    'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
  ),
  'grant_types?': type(GrantTypeEnumSchema).array(),
  'client_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'access_code_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'access_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_threshold?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
    ),
  'include_claims_in_id_token?': type('boolean').describe(
    "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
  ),
  'signing_key?': type('string.uuid | null').describe('Key used to sign the tokens.'),
  'encryption_key?': type('string.uuid | null').describe(
    'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
  ),
  redirect_uris: type(RedirectURIRequestSchema).array(),
  'logout_uri?': 'string.url',
  'logout_method?': OAuth2ProviderLogoutMethodEnumSchema.describe(
    'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
  ),
  'sub_mode?': SubModeEnumSchema.describe(
    'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
  ),
  'issuer_mode?': IssuerModeEnumSchema.describe(
    'Configure how the issuer field of the ID Token should be filled.',
  ),
  'jwt_federation_sources?': 'string.uuid[]',
  'jwt_federation_providers?': 'number.integer[]',
}).describe('OAuth2Provider Serializer')

export type OAuth2ProviderRequestSchema = typeof OAuth2ProviderRequestSchema.infer

export const OAuth2ProviderSetupURLsSchema = type({
  issuer: 'string',
  authorize: 'string',
  token: 'string',
  user_info: 'string',
  provider_info: 'string',
  logout: 'string',
  jwks: 'string',
  dcr_registration: 'string | null',
}).describe('OAuth2 Provider Metadata serializer')

export type OAuth2ProviderSetupURLsSchema = typeof OAuth2ProviderSetupURLsSchema.infer

export const ProviderTypeEnumSchema = type(
  "'openidconnect' | 'apple' | 'discord' | 'entraid' | 'facebook' | 'github' | 'gitlab' | 'google' | 'mailcow' | 'okta' | 'patreon' | 'reddit' | 'slack' | 'twitch' | 'twitter' | 'wechat'",
)

export type ProviderTypeEnumSchema = typeof ProviderTypeEnumSchema.infer

export const PKCEMethodEnumSchema = type("'none' | 'plain' | 'S256'")

export type PKCEMethodEnumSchema = typeof PKCEMethodEnumSchema.infer

export const SourceTypeSchema = type({
  name: 'string',
  verbose_name: 'string',
  urls_customizable: 'boolean',
  request_token_url: 'string | null',
  authorization_url: 'string | null',
  access_token_url: 'string | null',
  profile_url: 'string | null',
  oidc_well_known_url: 'string | null',
  oidc_jwks_url: 'string | null',
}).describe('Serializer for SourceType')

export type SourceTypeSchema = typeof SourceTypeSchema.infer

export const OAuthSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: 'string | null',
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  provider_type: ProviderTypeEnumSchema,
  'request_token_url?': type('string | null').describe(
    'URL used to request the initial token. This URL is only required for OAuth 1.',
  ),
  'authorization_url?': type('string | null').describe(
    'URL the user is redirect to to conest the flow.',
  ),
  'access_token_url?': type('string | null').describe('URL used by authentik to retrieve tokens.'),
  'profile_url?': type('string | null').describe('URL used by authentik to get user information.'),
  'pkce?': PKCEMethodEnumSchema,
  consumer_key: 'string',
  callback_url: type('string').describe('Get OAuth Callback URL'),
  'additional_scopes?': 'string',
  type: SourceTypeSchema,
  'oidc_well_known_url?': 'string',
  'oidc_jwks_url?': 'string',
  'oidc_jwks?': type({ '[string]': 'unknown' }),
  'authorization_code_auth_method?': AuthorizationCodeAuthMethodEnumSchema.describe(
    'How to perform authentication during an authorization_code token request flow',
  ),
}).describe('OAuth Source Serializer')

export type OAuthSourceSchema = typeof OAuthSourceSchema.infer

export const OAuthSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('OAuthSourcePropertyMapping Serializer')

export type OAuthSourcePropertyMappingSchema = typeof OAuthSourcePropertyMappingSchema.infer

export const OAuthSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('OAuthSourcePropertyMapping Serializer')

export type OAuthSourcePropertyMappingRequestSchema =
  typeof OAuthSourcePropertyMappingRequestSchema.infer

export const OAuthSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  provider_type: ProviderTypeEnumSchema,
  'request_token_url?': type('string | null').describe(
    'URL used to request the initial token. This URL is only required for OAuth 1.',
  ),
  'authorization_url?': type('string | null').describe(
    'URL the user is redirect to to conest the flow.',
  ),
  'access_token_url?': type('string | null').describe('URL used by authentik to retrieve tokens.'),
  'profile_url?': type('string | null').describe('URL used by authentik to get user information.'),
  'pkce?': PKCEMethodEnumSchema,
  consumer_key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'consumer_secret?': 'string',
  'additional_scopes?': 'string',
  'oidc_well_known_url?': 'string',
  'oidc_jwks_url?': 'string',
  'oidc_jwks?': type({ '[string]': 'unknown' }),
  'authorization_code_auth_method?': AuthorizationCodeAuthMethodEnumSchema.describe(
    'How to perform authentication during an authorization_code token request flow',
  ),
}).describe('OAuth Source Serializer')

export type OAuthSourceRequestSchema = typeof OAuthSourceRequestSchema.infer

export const ObjectAttributeTypeEnumSchema = type("'text' | 'number' | 'boolean'")

export type ObjectAttributeTypeEnumSchema = typeof ObjectAttributeTypeEnumSchema.infer

export const ObjectAttributeSchema = type({
  pk: 'string.uuid',
  object_type: 'string',
  object_type_obj: ContentTypeSchema,
  'enabled?': 'boolean',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  key: 'string',
  label: 'string',
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'regex?': 'string',
  type: ObjectAttributeTypeEnumSchema,
  'group?': 'string',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'is_unique?': 'boolean',
  'is_required?': 'boolean',
})

export type ObjectAttributeSchema = typeof ObjectAttributeSchema.infer

export const ObjectAttributeRequestSchema = type({
  object_type: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'regex?': 'string',
  type: ObjectAttributeTypeEnumSchema,
  'group?': 'string',
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'is_unique?': 'boolean',
  'is_required?': 'boolean',
})

export type ObjectAttributeRequestSchema = typeof ObjectAttributeRequestSchema.infer

export const OffboardingActionEnumSchema = type("'deactivate' | 'delete'")

export type OffboardingActionEnumSchema = typeof OffboardingActionEnumSchema.infer

export const OffboardingStatusEnumSchema = type("'pending' | 'completed' | 'failed' | 'canceled'")

export type OffboardingStatusEnumSchema = typeof OffboardingStatusEnumSchema.infer

export const OpenIDConnectConfigurationSchema = type({
  issuer: 'string',
  authorization_endpoint: 'string',
  token_endpoint: 'string',
  userinfo_endpoint: 'string',
  end_session_endpoint: 'string',
  introspection_endpoint: 'string',
  jwks_uri: 'string',
  response_types_supported: 'string[]',
  id_token_signing_alg_values_supported: 'string[]',
  subject_types_supported: 'string[]',
  token_endpoint_auth_methods_supported: 'string[]',
}).describe('rest_framework Serializer for OIDC Configuration')

export type OpenIDConnectConfigurationSchema = typeof OpenIDConnectConfigurationSchema.infer

export const OutpostTypeEnumSchema = type("'proxy' | 'ldap' | 'radius' | 'rac'")

export type OutpostTypeEnumSchema = typeof OutpostTypeEnumSchema.infer

export const ServiceConnectionSchema = type({
  pk: 'string.uuid',
  name: 'string',
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  component: type('string').describe('Return component used to edit this object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('ServiceConnection Serializer')

export type ServiceConnectionSchema = typeof ServiceConnectionSchema.infer

export const OutpostSchema = type({
  pk: 'string.uuid',
  name: 'string',
  type: OutpostTypeEnumSchema,
  providers: 'number.integer[]',
  providers_obj: type(ProviderSchema).array(),
  'service_connection?': type('string.uuid | null').describe(
    'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
  ),
  service_connection_obj: type(ServiceConnectionSchema).or('null'),
  refresh_interval_s: 'number.integer',
  token_identifier: type('string').describe('Get Token identifier'),
  config: type({ '[string]': 'unknown' }),
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
}).describe('Outpost Serializer')

export type OutpostSchema = typeof OutpostSchema.infer

export const OutpostDefaultConfigSchema = type({
  config: type({ '[string]': 'unknown' }),
}).describe('Global default outpost config')

export type OutpostDefaultConfigSchema = typeof OutpostDefaultConfigSchema.infer

export const OutpostHealthSchema = type({
  uid: 'string',
  last_seen: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  version: 'string',
  golang_version: 'string',
  openssl_enabled: 'boolean',
  openssl_version: 'string',
  fips_enabled: type('boolean | null').describe('Get FIPS enabled'),
  version_should: 'string',
  version_outdated: 'boolean',
  build_hash: 'string',
  build_hash_should: 'string',
  hostname: 'string',
}).describe('Outpost health status')

export type OutpostHealthSchema = typeof OutpostHealthSchema.infer

export const OutpostRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: OutpostTypeEnumSchema,
  providers: 'number.integer[]',
  'service_connection?': type('string.uuid | null').describe(
    'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
  ),
  config: type({ '[string]': 'unknown' }),
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
}).describe('Outpost Serializer')

export type OutpostRequestSchema = typeof OutpostRequestSchema.infer

export const PaginationSchema = type({
  next: 'number',
  previous: 'number',
  count: 'number',
  current: 'number',
  total_pages: 'number',
  start_index: 'number',
  end_index: 'number',
})

export type PaginationSchema = typeof PaginationSchema.infer

export const PaginatedAccountLockdownStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AccountLockdownStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedAccountLockdownStageListSchema =
  typeof PaginatedAccountLockdownStageListSchema.infer

export const PaginatedAgentConnectorListSchema = type({
  pagination: PaginationSchema,
  results: type(AgentConnectorSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedAgentConnectorListSchema = typeof PaginatedAgentConnectorListSchema.infer

export const PaginatedAgentListSchema = type({
  pagination: PaginationSchema,
  results: type(AgentSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedAgentListSchema = typeof PaginatedAgentListSchema.infer

export const PaginatedAppleIndependentSecureEnclaveListSchema = type({
  pagination: PaginationSchema,
  results: type(AppleIndependentSecureEnclaveSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedAppleIndependentSecureEnclaveListSchema =
  typeof PaginatedAppleIndependentSecureEnclaveListSchema.infer

export const PaginatedApplicationEntitlementListSchema = type({
  pagination: PaginationSchema,
  results: type(ApplicationEntitlementSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedApplicationEntitlementListSchema =
  typeof PaginatedApplicationEntitlementListSchema.infer

export const PaginatedApplicationListSchema = type({
  pagination: PaginationSchema,
  results: type(ApplicationSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedApplicationListSchema = typeof PaginatedApplicationListSchema.infer

export const PaginatedAuthenticatedSessionListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatedSessionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedAuthenticatedSessionListSchema =
  typeof PaginatedAuthenticatedSessionListSchema.infer

export const PaginatedAuthenticatorDuoStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorDuoStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedAuthenticatorDuoStageListSchema =
  typeof PaginatedAuthenticatorDuoStageListSchema.infer

export const PaginatedAuthenticatorEmailStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorEmailStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedAuthenticatorEmailStageListSchema =
  typeof PaginatedAuthenticatorEmailStageListSchema.infer

export const PaginatedAuthenticatorEndpointGDTCStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorEndpointGDTCStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedAuthenticatorEndpointGDTCStageListSchema =
  typeof PaginatedAuthenticatorEndpointGDTCStageListSchema.infer

export const PaginatedAuthenticatorSMSStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorSMSStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedAuthenticatorSMSStageListSchema =
  typeof PaginatedAuthenticatorSMSStageListSchema.infer

export const PaginatedAuthenticatorStaticStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorStaticStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedAuthenticatorStaticStageListSchema =
  typeof PaginatedAuthenticatorStaticStageListSchema.infer

export const PaginatedAuthenticatorTOTPStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorTOTPStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedAuthenticatorTOTPStageListSchema =
  typeof PaginatedAuthenticatorTOTPStageListSchema.infer

export const PaginatedAuthenticatorValidateStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorValidateStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedAuthenticatorValidateStageListSchema =
  typeof PaginatedAuthenticatorValidateStageListSchema.infer

export const PaginatedAuthenticatorWebAuthnStageListSchema = type({
  pagination: PaginationSchema,
  results: type(AuthenticatorWebAuthnStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedAuthenticatorWebAuthnStageListSchema =
  typeof PaginatedAuthenticatorWebAuthnStageListSchema.infer

export const PaginatedBlueprintInstanceListSchema = type({
  pagination: PaginationSchema,
  results: type(BlueprintInstanceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedBlueprintInstanceListSchema = typeof PaginatedBlueprintInstanceListSchema.infer

export const PaginatedBrandListSchema = type({
  pagination: PaginationSchema,
  results: type(BrandSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedBrandListSchema = typeof PaginatedBrandListSchema.infer

export const PaginatedCaptchaStageListSchema = type({
  pagination: PaginationSchema,
  results: type(CaptchaStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedCaptchaStageListSchema = typeof PaginatedCaptchaStageListSchema.infer

export const PaginatedCertificateKeyPairListSchema = type({
  pagination: PaginationSchema,
  results: type(CertificateKeyPairSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedCertificateKeyPairListSchema =
  typeof PaginatedCertificateKeyPairListSchema.infer

export const PaginatedConnectionTokenListSchema = type({
  pagination: PaginationSchema,
  results: type(ConnectionTokenSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedConnectionTokenListSchema = typeof PaginatedConnectionTokenListSchema.infer

export const PaginatedConnectorListSchema = type({
  pagination: PaginationSchema,
  results: type(ConnectorSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedConnectorListSchema = typeof PaginatedConnectorListSchema.infer

export const PaginatedConsentStageListSchema = type({
  pagination: PaginationSchema,
  results: type(ConsentStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedConsentStageListSchema = typeof PaginatedConsentStageListSchema.infer

export const PaginatedCustomPermissionListSchema = type({
  pagination: PaginationSchema,
  results: type(CustomPermissionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedCustomPermissionListSchema = typeof PaginatedCustomPermissionListSchema.infer

export const PaginatedDataExportListSchema = type({
  pagination: PaginationSchema,
  results: type(DataExportSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedDataExportListSchema = typeof PaginatedDataExportListSchema.infer

export const PaginatedDenyStageListSchema = type({
  pagination: PaginationSchema,
  results: type(DenyStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedDenyStageListSchema = typeof PaginatedDenyStageListSchema.infer

export const PaginatedDeviceAccessGroupListSchema = type({
  pagination: PaginationSchema,
  results: type(DeviceAccessGroupSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedDeviceAccessGroupListSchema = typeof PaginatedDeviceAccessGroupListSchema.infer

export const PaginatedDeviceUserBindingListSchema = type({
  pagination: PaginationSchema,
  results: type(DeviceUserBindingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedDeviceUserBindingListSchema = typeof PaginatedDeviceUserBindingListSchema.infer

export const PaginatedDockerServiceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(DockerServiceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedDockerServiceConnectionListSchema =
  typeof PaginatedDockerServiceConnectionListSchema.infer

export const PaginatedDummyPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(DummyPolicySchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedDummyPolicyListSchema = typeof PaginatedDummyPolicyListSchema.infer

export const PaginatedDummyStageListSchema = type({
  pagination: PaginationSchema,
  results: type(DummyStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedDummyStageListSchema = typeof PaginatedDummyStageListSchema.infer

export const PaginatedDuoDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(DuoDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedDuoDeviceListSchema = typeof PaginatedDuoDeviceListSchema.infer

export const PaginatedEmailDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(EmailDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedEmailDeviceListSchema = typeof PaginatedEmailDeviceListSchema.infer

export const PaginatedEmailStageListSchema = type({
  pagination: PaginationSchema,
  results: type(EmailStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedEmailStageListSchema = typeof PaginatedEmailStageListSchema.infer

export const PaginatedEndpointDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(EndpointDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedEndpointDeviceListSchema = typeof PaginatedEndpointDeviceListSchema.infer

export const PaginatedEndpointStageListSchema = type({
  pagination: PaginationSchema,
  results: type(EndpointStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedEndpointStageListSchema = typeof PaginatedEndpointStageListSchema.infer

export const PaginatedEnrollmentTokenListSchema = type({
  pagination: PaginationSchema,
  results: type(EnrollmentTokenSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedEnrollmentTokenListSchema = typeof PaginatedEnrollmentTokenListSchema.infer

export const PaginatedEventListSchema = type({
  pagination: PaginationSchema,
  results: type(EventSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedEventListSchema = typeof PaginatedEventListSchema.infer

export const PaginatedEventMatcherPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(EventMatcherPolicySchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedEventMatcherPolicyListSchema =
  typeof PaginatedEventMatcherPolicyListSchema.infer

export const PaginatedExpiringBaseGrantModelListSchema = type({
  pagination: PaginationSchema,
  results: type(ExpiringBaseGrantModelSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedExpiringBaseGrantModelListSchema =
  typeof PaginatedExpiringBaseGrantModelListSchema.infer

export const PaginatedExpressionPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(ExpressionPolicySchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedExpressionPolicyListSchema = typeof PaginatedExpressionPolicyListSchema.infer

export const PaginatedExtraRoleObjectPermissionListSchema = type({
  pagination: PaginationSchema,
  results: type(ExtraRoleObjectPermissionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedExtraRoleObjectPermissionListSchema =
  typeof PaginatedExtraRoleObjectPermissionListSchema.infer

export const PaginatedFleetConnectorListSchema = type({
  pagination: PaginationSchema,
  results: type(FleetConnectorSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedFleetConnectorListSchema = typeof PaginatedFleetConnectorListSchema.infer

export const PaginatedFlowListSchema = type({
  pagination: PaginationSchema,
  results: type(FlowSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedFlowListSchema = typeof PaginatedFlowListSchema.infer

export const PaginatedFlowStageBindingListSchema = type({
  pagination: PaginationSchema,
  results: type(FlowStageBindingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedFlowStageBindingListSchema = typeof PaginatedFlowStageBindingListSchema.infer

export const PaginatedGeoIPPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(GeoIPPolicySchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGeoIPPolicyListSchema = typeof PaginatedGeoIPPolicyListSchema.infer

export const PaginatedGoogleChromeConnectorListSchema = type({
  pagination: PaginationSchema,
  results: type(GoogleChromeConnectorSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGoogleChromeConnectorListSchema =
  typeof PaginatedGoogleChromeConnectorListSchema.infer

export const PaginatedGoogleEndpointDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(GoogleEndpointDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGoogleEndpointDeviceListSchema =
  typeof PaginatedGoogleEndpointDeviceListSchema.infer

export const PaginatedGoogleWorkspaceProviderGroupListSchema = type({
  pagination: PaginationSchema,
  results: type(GoogleWorkspaceProviderGroupSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGoogleWorkspaceProviderGroupListSchema =
  typeof PaginatedGoogleWorkspaceProviderGroupListSchema.infer

export const PaginatedGoogleWorkspaceProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(GoogleWorkspaceProviderSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGoogleWorkspaceProviderListSchema =
  typeof PaginatedGoogleWorkspaceProviderListSchema.infer

export const PaginatedGoogleWorkspaceProviderMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(GoogleWorkspaceProviderMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGoogleWorkspaceProviderMappingListSchema =
  typeof PaginatedGoogleWorkspaceProviderMappingListSchema.infer

export const PaginatedGoogleWorkspaceProviderUserListSchema = type({
  pagination: PaginationSchema,
  results: type(GoogleWorkspaceProviderUserSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGoogleWorkspaceProviderUserListSchema =
  typeof PaginatedGoogleWorkspaceProviderUserListSchema.infer

export const PaginatedGrantRequestListSchema = type({
  pagination: PaginationSchema,
  results: type(GrantRequestSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGrantRequestListSchema = typeof PaginatedGrantRequestListSchema.infer

export const PaginatedGroupKerberosSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupKerberosSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGroupKerberosSourceConnectionListSchema =
  typeof PaginatedGroupKerberosSourceConnectionListSchema.infer

export const PaginatedGroupLDAPSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupLDAPSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGroupLDAPSourceConnectionListSchema =
  typeof PaginatedGroupLDAPSourceConnectionListSchema.infer

export const PaginatedGroupListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGroupListSchema = typeof PaginatedGroupListSchema.infer

export const PaginatedGroupOAuthSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupOAuthSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGroupOAuthSourceConnectionListSchema =
  typeof PaginatedGroupOAuthSourceConnectionListSchema.infer

export const PaginatedGroupPlexSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupPlexSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGroupPlexSourceConnectionListSchema =
  typeof PaginatedGroupPlexSourceConnectionListSchema.infer

export const PaginatedGroupSAMLSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupSAMLSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGroupSAMLSourceConnectionListSchema =
  typeof PaginatedGroupSAMLSourceConnectionListSchema.infer

export const PaginatedGroupSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGroupSourceConnectionListSchema =
  typeof PaginatedGroupSourceConnectionListSchema.infer

export const PaginatedGroupTelegramSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(GroupTelegramSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedGroupTelegramSourceConnectionListSchema =
  typeof PaginatedGroupTelegramSourceConnectionListSchema.infer

export const PaginatedIdentificationStageListSchema = type({
  pagination: PaginationSchema,
  results: type(IdentificationStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedIdentificationStageListSchema =
  typeof PaginatedIdentificationStageListSchema.infer

export const PaginatedInitialPermissionsListSchema = type({
  pagination: PaginationSchema,
  results: type(InitialPermissionsSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedInitialPermissionsListSchema =
  typeof PaginatedInitialPermissionsListSchema.infer

export const PaginatedInvitationListSchema = type({
  pagination: PaginationSchema,
  results: type(InvitationSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedInvitationListSchema = typeof PaginatedInvitationListSchema.infer

export const PaginatedInvitationStageListSchema = type({
  pagination: PaginationSchema,
  results: type(InvitationStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedInvitationStageListSchema = typeof PaginatedInvitationStageListSchema.infer

export const PaginatedKerberosSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(KerberosSourceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedKerberosSourceListSchema = typeof PaginatedKerberosSourceListSchema.infer

export const PaginatedKerberosSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(KerberosSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedKerberosSourcePropertyMappingListSchema =
  typeof PaginatedKerberosSourcePropertyMappingListSchema.infer

export const PaginatedKubernetesServiceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(KubernetesServiceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedKubernetesServiceConnectionListSchema =
  typeof PaginatedKubernetesServiceConnectionListSchema.infer

export const PaginatedLDAPOutpostConfigListSchema = type({
  pagination: PaginationSchema,
  results: type(LDAPOutpostConfigSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedLDAPOutpostConfigListSchema = typeof PaginatedLDAPOutpostConfigListSchema.infer

export const PaginatedLDAPProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(LDAPProviderSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedLDAPProviderListSchema = typeof PaginatedLDAPProviderListSchema.infer

export const PaginatedLDAPSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(LDAPSourceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedLDAPSourceListSchema = typeof PaginatedLDAPSourceListSchema.infer

export const PaginatedLDAPSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(LDAPSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedLDAPSourcePropertyMappingListSchema =
  typeof PaginatedLDAPSourcePropertyMappingListSchema.infer

export const PaginatedLicenseListSchema = type({
  pagination: PaginationSchema,
  results: type(LicenseSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedLicenseListSchema = typeof PaginatedLicenseListSchema.infer

export const PaginatedLifecycleIterationListSchema = type({
  pagination: PaginationSchema,
  results: type(LifecycleIterationSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedLifecycleIterationListSchema =
  typeof PaginatedLifecycleIterationListSchema.infer

export const PaginatedLifecycleRuleListSchema = type({
  pagination: PaginationSchema,
  results: type(LifecycleRuleSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedLifecycleRuleListSchema = typeof PaginatedLifecycleRuleListSchema.infer

export const PaginatedMicrosoftEntraProviderGroupListSchema = type({
  pagination: PaginationSchema,
  results: type(MicrosoftEntraProviderGroupSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedMicrosoftEntraProviderGroupListSchema =
  typeof PaginatedMicrosoftEntraProviderGroupListSchema.infer

export const PaginatedMicrosoftEntraProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(MicrosoftEntraProviderSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedMicrosoftEntraProviderListSchema =
  typeof PaginatedMicrosoftEntraProviderListSchema.infer

export const PaginatedMicrosoftEntraProviderMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(MicrosoftEntraProviderMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedMicrosoftEntraProviderMappingListSchema =
  typeof PaginatedMicrosoftEntraProviderMappingListSchema.infer

export const PaginatedMicrosoftEntraProviderUserListSchema = type({
  pagination: PaginationSchema,
  results: type(MicrosoftEntraProviderUserSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedMicrosoftEntraProviderUserListSchema =
  typeof PaginatedMicrosoftEntraProviderUserListSchema.infer

export const PaginatedMicrosoftIntuneConnectorListSchema = type({
  pagination: PaginationSchema,
  results: type(MicrosoftIntuneConnectorSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedMicrosoftIntuneConnectorListSchema =
  typeof PaginatedMicrosoftIntuneConnectorListSchema.infer

export const PaginatedMutualTLSStageListSchema = type({
  pagination: PaginationSchema,
  results: type(MutualTLSStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedMutualTLSStageListSchema = typeof PaginatedMutualTLSStageListSchema.infer

export const PaginatedNotificationListSchema = type({
  pagination: PaginationSchema,
  results: type(NotificationSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedNotificationListSchema = typeof PaginatedNotificationListSchema.infer

export const PaginatedNotificationRuleListSchema = type({
  pagination: PaginationSchema,
  results: type(NotificationRuleSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedNotificationRuleListSchema = typeof PaginatedNotificationRuleListSchema.infer

export const PaginatedNotificationTransportListSchema = type({
  pagination: PaginationSchema,
  results: type(NotificationTransportSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedNotificationTransportListSchema =
  typeof PaginatedNotificationTransportListSchema.infer

export const PaginatedNotificationWebhookMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(NotificationWebhookMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedNotificationWebhookMappingListSchema =
  typeof PaginatedNotificationWebhookMappingListSchema.infer

export const PaginatedOAuth2DynamicClientRegistrationListSchema = type({
  pagination: PaginationSchema,
  results: type(OAuth2DynamicClientRegistrationSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedOAuth2DynamicClientRegistrationListSchema =
  typeof PaginatedOAuth2DynamicClientRegistrationListSchema.infer

export const PaginatedOAuth2ProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(OAuth2ProviderSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedOAuth2ProviderListSchema = typeof PaginatedOAuth2ProviderListSchema.infer

export const PaginatedOAuthSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(OAuthSourceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedOAuthSourceListSchema = typeof PaginatedOAuthSourceListSchema.infer

export const PaginatedOAuthSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(OAuthSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedOAuthSourcePropertyMappingListSchema =
  typeof PaginatedOAuthSourcePropertyMappingListSchema.infer

export const PaginatedObjectAttributeListSchema = type({
  pagination: PaginationSchema,
  results: type(ObjectAttributeSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedObjectAttributeListSchema = typeof PaginatedObjectAttributeListSchema.infer

export const PaginatedOutpostListSchema = type({
  pagination: PaginationSchema,
  results: type(OutpostSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedOutpostListSchema = typeof PaginatedOutpostListSchema.infer

export const PasswordExpiryPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  days: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deny_only?': 'boolean',
}).describe('Password Expiry Policy Serializer')

export type PasswordExpiryPolicySchema = typeof PasswordExpiryPolicySchema.infer

export const PaginatedPasswordExpiryPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(PasswordExpiryPolicySchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedPasswordExpiryPolicyListSchema =
  typeof PaginatedPasswordExpiryPolicyListSchema.infer

export const PasswordPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'password_field?': type('string').describe(
    'Field key to check, field keys defined in Prompt stages are available.',
  ),
  'amount_digits?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_uppercase?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_lowercase?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_symbols?': 'number.integer >= 0 & number.integer <= 2147483647',
  'length_min?': 'number.integer >= 0 & number.integer <= 2147483647',
  'symbol_charset?': 'string',
  'error_message?': 'string',
  'check_static_rules?': 'boolean',
  'check_have_i_been_pwned?': 'boolean',
  'check_zxcvbn?': 'boolean',
  'hibp_allowed_count?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'How many times the password hash is allowed to be on haveibeenpwned',
  ),
  'zxcvbn_score_threshold?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'If the zxcvbn score is equal or less than this value, the policy will fail.',
  ),
}).describe('Password Policy Serializer')

export type PasswordPolicySchema = typeof PasswordPolicySchema.infer

export const PaginatedPasswordPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(PasswordPolicySchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedPasswordPolicyListSchema = typeof PaginatedPasswordPolicyListSchema.infer

export const PasswordStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  backends: type(BackendsEnumSchema)
    .array()
    .describe('Selection of backends to test the password against.'),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'failed_attempts_before_cancel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
  ),
  'failed_attempts_before_lockout?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
  ),
  'last_attempt_warning_message?': type('string').describe(
    'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
  ),
  'lockout_message?': type('string').describe(
    "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
  ),
  'allow_show_password?': type('boolean').describe(
    "When enabled, provides a 'show password' button with the password input field.",
  ),
}).describe('PasswordStage Serializer')

export type PasswordStageSchema = typeof PasswordStageSchema.infer

export const PaginatedPasswordStageListSchema = type({
  pagination: PaginationSchema,
  results: type(PasswordStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedPasswordStageListSchema = typeof PaginatedPasswordStageListSchema.infer

export const PermissionCheckSchema = type({
  pk: 'string.uuid',
  name: 'string',
  expression: 'string',
  endpoints: 'string[]',
  unknown_endpoints: 'string[]',
  unknown_fields: type({ '[string]': 'string[]' }),
})

export type PermissionCheckSchema = typeof PermissionCheckSchema.infer

export const PaginatedPermissionCheckListSchema = type({
  pagination: PaginationSchema,
  results: type(PermissionCheckSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedPermissionCheckListSchema = typeof PaginatedPermissionCheckListSchema.infer

export const PaginatedPermissionListSchema = type({
  pagination: PaginationSchema,
  results: type(PermissionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedPermissionListSchema = typeof PaginatedPermissionListSchema.infer

export const PlexSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: 'string',
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  'client_id?': type('string').describe('Client identifier used to talk to Plex.'),
  'allowed_servers?': type('string[]').describe(
    'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
  ),
  'allow_friends?': type('boolean').describe(
    "Allow friends to authenticate, even if you don't share a server.",
  ),
  plex_token: type('string').describe('Plex token used to check friends'),
}).describe('Plex Source Serializer')

export type PlexSourceSchema = typeof PlexSourceSchema.infer

export const PaginatedPlexSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(PlexSourceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedPlexSourceListSchema = typeof PaginatedPlexSourceListSchema.infer

export const PlexSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('PlexSourcePropertyMapping Serializer')

export type PlexSourcePropertyMappingSchema = typeof PlexSourcePropertyMappingSchema.infer

export const PaginatedPlexSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(PlexSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedPlexSourcePropertyMappingListSchema =
  typeof PaginatedPlexSourcePropertyMappingListSchema.infer

export const PolicyBindingSchema = type({
  pk: 'string.uuid',
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  policy_obj: type(PolicySchema).or('null'),
  group_obj: type(PartialGroupSchema).or('null'),
  user_obj: type(PartialUserSchema).or('null'),
  target: 'string.uuid',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
  expires: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  expiring: 'boolean',
}).describe('PolicyBinding Serializer')

export type PolicyBindingSchema = typeof PolicyBindingSchema.infer

export const PaginatedPolicyBindingListSchema = type({
  pagination: PaginationSchema,
  results: type(PolicyBindingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedPolicyBindingListSchema = typeof PaginatedPolicyBindingListSchema.infer

export const PaginatedPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(PolicySchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedPolicyListSchema = typeof PaginatedPolicyListSchema.infer

export const PromptStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  fields: 'string.uuid[]',
  'validation_policies?': 'string.uuid[]',
}).describe('PromptStage Serializer')

export type PromptStageSchema = typeof PromptStageSchema.infer

export const PromptSchema = type({
  pk: 'string.uuid',
  name: 'string',
  field_key: type('string').describe('Name of the form field, also used to store the value'),
  label: 'string',
  type: PromptTypeEnumSchema,
  'required?': 'boolean',
  'placeholder?': type('string').describe(
    'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
  ),
  'initial_value?': type('string').describe(
    'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
  ),
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  prompt_stages_obj: type(PromptStageSchema).array(),
  'sub_text?': 'string',
  'placeholder_expression?': 'boolean',
  'initial_value_expression?': 'boolean',
}).describe('Prompt Serializer')

export type PromptSchema = typeof PromptSchema.infer

export const PaginatedPromptListSchema = type({
  pagination: PaginationSchema,
  results: type(PromptSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedPromptListSchema = typeof PaginatedPromptListSchema.infer

export const PaginatedPromptStageListSchema = type({
  pagination: PaginationSchema,
  results: type(PromptStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedPromptStageListSchema = typeof PaginatedPromptStageListSchema.infer

export const PropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('PropertyMapping Serializer')

export type PropertyMappingSchema = typeof PropertyMappingSchema.infer

export const PaginatedPropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(PropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedPropertyMappingListSchema = typeof PaginatedPropertyMappingListSchema.infer

export const PaginatedProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(ProviderSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedProviderListSchema = typeof PaginatedProviderListSchema.infer

export const ProxyModeSchema = type("'proxy' | 'forward_single' | 'forward_domain'")

export type ProxyModeSchema = typeof ProxyModeSchema.infer

export const ProxyOutpostConfigSchema = type({
  pk: 'number.integer',
  name: 'string',
  'internal_host?': 'string.url',
  external_host: 'string.url',
  'internal_host_ssl_validation?': type('boolean').describe(
    'Validate SSL Certificates of upstream servers',
  ),
  'client_id?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  oidc_configuration: OpenIDConnectConfigurationSchema,
  'cookie_secret?': 'string',
  'certificate?': 'string.uuid | null',
  'skip_path_regex?': type('string').describe(
    'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
  ),
  'basic_auth_enabled?': type('boolean').describe(
    'Set a custom HTTP-Basic Authentication header based on values from authentik.',
  ),
  'basic_auth_password_attribute?': type('string').describe(
    'User/Group Attribute used for the password part of the HTTP-Basic Header.',
  ),
  'basic_auth_user_attribute?': type('string').describe(
    "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
  ),
  'mode?': ProxyModeSchema.describe(
    'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
  ),
  'cookie_domain?': 'string',
  access_token_validity: type('number | null').describe('Get token validity as second count'),
  'intercept_header_auth?': type('boolean').describe(
    'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
  ),
  scopes_to_request: type('string[]').describe(
    'Get all the scope names the outpost should request,\nincluding custom-defined ones',
  ),
  assigned_application_slug: type('string').describe('Internal application name, used in URLs.'),
  assigned_application_name: type('string').describe("Application's display Name."),
}).describe('Proxy provider serializer for outposts')

export type ProxyOutpostConfigSchema = typeof ProxyOutpostConfigSchema.infer

export const PaginatedProxyOutpostConfigListSchema = type({
  pagination: PaginationSchema,
  results: type(ProxyOutpostConfigSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedProxyOutpostConfigListSchema =
  typeof PaginatedProxyOutpostConfigListSchema.infer

export const ProxyProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  client_id: 'string',
  'internal_host?': 'string.url',
  external_host: 'string.url',
  'internal_host_ssl_validation?': type('boolean').describe(
    'Validate SSL Certificates of upstream servers',
  ),
  'certificate?': 'string.uuid | null',
  'skip_path_regex?': type('string').describe(
    'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
  ),
  'basic_auth_enabled?': type('boolean').describe(
    'Set a custom HTTP-Basic Authentication header based on values from authentik.',
  ),
  'basic_auth_password_attribute?': type('string').describe(
    'User/Group Attribute used for the password part of the HTTP-Basic Header.',
  ),
  'basic_auth_user_attribute?': type('string').describe(
    "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
  ),
  'mode?': ProxyModeSchema.describe(
    'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
  ),
  'intercept_header_auth?': type('boolean').describe(
    'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
  ),
  redirect_uris: type(RedirectURISchema).array(),
  'cookie_domain?': 'string',
  'jwt_federation_sources?': 'string.uuid[]',
  'jwt_federation_providers?': 'number.integer[]',
  'access_token_validity?': type('string').describe(
    'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'refresh_token_validity?': type('string').describe(
    'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  outpost_set: 'string[]',
}).describe('ProxyProvider Serializer')

export type ProxyProviderSchema = typeof ProxyProviderSchema.infer

export const PaginatedProxyProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(ProxyProviderSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedProxyProviderListSchema = typeof PaginatedProxyProviderListSchema.infer

export const RACDeviceProtocolSchema = type({
  protocol: 'string',
  launch_url: 'string | null',
}).describe('A protocol a device can be connected to with')

export type RACDeviceProtocolSchema = typeof RACDeviceProtocolSchema.infer

export const RACDeviceSchema = type({
  'device_uuid?': 'string.uuid',
  name: 'string',
  protocols: type(RACDeviceProtocolSchema).array(),
  override_pk: type('number.integer | null').describe(
    "Primary key of this device's connection override, if it has one",
  ),
}).describe(
  'Device as it can be launched through a RAC provider. Deliberately does not\ninclude any connection settings, as this is also used by end-users launching a\nconnection.',
)

export type RACDeviceSchema = typeof RACDeviceSchema.infer

export const PaginatedRACDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(RACDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedRACDeviceListSchema = typeof PaginatedRACDeviceListSchema.infer

export const RACPropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  'expression?': 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  static_settings: type({ '[string]': 'unknown' }),
}).describe('RACPropertyMapping Serializer')

export type RACPropertyMappingSchema = typeof RACPropertyMappingSchema.infer

export const PaginatedRACPropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(RACPropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedRACPropertyMappingListSchema =
  typeof PaginatedRACPropertyMappingListSchema.infer

export const PaginatedRACProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(RACProviderSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedRACProviderListSchema = typeof PaginatedRACProviderListSchema.infer

export const RadiusOutpostConfigSchema = type({
  pk: 'number.integer',
  name: 'string',
  application_slug: 'string',
  auth_flow_slug: 'string',
  'client_networks?': type('string').describe(
    'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
  ),
  'shared_secret?': type('string').describe(
    'Shared secret between clients and server to hash packets.',
  ),
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
  'certificate?': 'string.uuid | null',
}).describe('RadiusProvider Serializer')

export type RadiusOutpostConfigSchema = typeof RadiusOutpostConfigSchema.infer

export const PaginatedRadiusOutpostConfigListSchema = type({
  pagination: PaginationSchema,
  results: type(RadiusOutpostConfigSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedRadiusOutpostConfigListSchema =
  typeof PaginatedRadiusOutpostConfigListSchema.infer

export const RadiusProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'client_networks?': type('string').describe(
    'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
  ),
  'shared_secret?': type('string').describe(
    'Shared secret between clients and server to hash packets.',
  ),
  outpost_set: 'string[]',
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
  'certificate?': 'string.uuid | null',
}).describe('RadiusProvider Serializer')

export type RadiusProviderSchema = typeof RadiusProviderSchema.infer

export const PaginatedRadiusProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(RadiusProviderSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedRadiusProviderListSchema = typeof PaginatedRadiusProviderListSchema.infer

export const RadiusProviderPropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('RadiusProviderPropertyMapping Serializer')

export type RadiusProviderPropertyMappingSchema = typeof RadiusProviderPropertyMappingSchema.infer

export const PaginatedRadiusProviderPropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(RadiusProviderPropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedRadiusProviderPropertyMappingListSchema =
  typeof PaginatedRadiusProviderPropertyMappingListSchema.infer

export const RedirectStageModeEnumSchema = type("'static' | 'flow'")

export type RedirectStageModeEnumSchema = typeof RedirectStageModeEnumSchema.infer

export const RedirectStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'keep_context?': 'boolean',
  mode: RedirectStageModeEnumSchema,
  'target_static?': 'string',
  'target_flow?': 'string.uuid | null',
}).describe('RedirectStage Serializer')

export type RedirectStageSchema = typeof RedirectStageSchema.infer

export const PaginatedRedirectStageListSchema = type({
  pagination: PaginationSchema,
  results: type(RedirectStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedRedirectStageListSchema = typeof PaginatedRedirectStageListSchema.infer

export const ReputationSchema = type({
  'pk?': 'string.uuid',
  identifier: 'string',
  ip: 'string',
  'ip_geo_data?': type({ '[string]': 'unknown' }),
  'ip_asn_data?': type({ '[string]': 'unknown' }),
  'score?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow(
      (data, ctx) => data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
    )
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    ),
  updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Reputation Serializer')

export type ReputationSchema = typeof ReputationSchema.infer

export const PaginatedReputationListSchema = type({
  pagination: PaginationSchema,
  results: type(ReputationSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedReputationListSchema = typeof PaginatedReputationListSchema.infer

export const ReputationPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'check_ip?': 'boolean',
  'check_username?': 'boolean',
  'threshold?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe('Reputation Policy Serializer')

export type ReputationPolicySchema = typeof ReputationPolicySchema.infer

export const PaginatedReputationPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(ReputationPolicySchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedReputationPolicyListSchema = typeof PaginatedReputationPolicyListSchema.infer

export const RequestRuleSchema = type({
  'uuid?': 'string.uuid',
  pbm_uuid: 'string.uuid',
  'policy_engine_mode?': PolicyEngineModeSchema,
  name: 'string',
  targets: 'string.uuid[]',
  'notification_transports?': 'string.uuid[]',
  'notification_mode?': NotificationModeEnumSchema,
  'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
  'min_reviewers_is_per_group?': 'boolean',
  'request_flow?': 'string.uuid | null',
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type RequestRuleSchema = typeof RequestRuleSchema.infer

export const RelatedTargetSchema = type({
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  pbm_uuid: 'string',
  label: 'string',
}).describe('Simplified related target object')

export type RelatedTargetSchema = typeof RelatedTargetSchema.infer

export const RequestRuleBindingSchema = type({
  'uuid?': 'string.uuid',
  pbm_uuid: 'string.uuid',
  'policy_engine_mode?': PolicyEngineModeSchema,
  rule: 'string.uuid',
  rule_obj: RequestRuleSchema,
  target: 'string.uuid',
  related: 'string.uuid[]',
  related_obj: type(RelatedTargetSchema).array(),
  'expiry_pending?': type('string').describe(
    'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
  ),
  'expiry_granted_max?': type('string').describe(
    'The maximum duration a grant approved against this binding can last.',
  ),
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type RequestRuleBindingSchema = typeof RequestRuleBindingSchema.infer

export const PaginatedRequestRuleBindingListSchema = type({
  pagination: PaginationSchema,
  results: type(RequestRuleBindingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedRequestRuleBindingListSchema =
  typeof PaginatedRequestRuleBindingListSchema.infer

export const RequestRuleChildBindingSchema = type({
  'uuid?': 'string.uuid',
  binding: 'string.uuid',
  target: 'string.uuid',
})

export type RequestRuleChildBindingSchema = typeof RequestRuleChildBindingSchema.infer

export const PaginatedRequestRuleChildBindingListSchema = type({
  pagination: PaginationSchema,
  results: type(RequestRuleChildBindingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedRequestRuleChildBindingListSchema =
  typeof PaginatedRequestRuleChildBindingListSchema.infer

export const PaginatedRequestRuleListSchema = type({
  pagination: PaginationSchema,
  results: type(RequestRuleSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedRequestRuleListSchema = typeof PaginatedRequestRuleListSchema.infer

export const PaginatedRequestableTargetListSchema = type({
  pagination: PaginationSchema,
  results: type(RequestableTargetSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedRequestableTargetListSchema = typeof PaginatedRequestableTargetListSchema.infer

export const RoleObjectPermissionSchema = type({
  id: 'number.integer',
  codename: 'string',
  model: 'string',
  app_label: 'string',
  object_pk: 'string',
  name: 'string',
}).describe('Role-bound object level permission')

export type RoleObjectPermissionSchema = typeof RoleObjectPermissionSchema.infer

export const RoleModelPermissionSchema = type({
  id: 'number.integer',
  codename: 'string',
  model: 'string',
  app_label: 'string',
  name: 'string',
}).describe('Role-bound object level permission')

export type RoleModelPermissionSchema = typeof RoleModelPermissionSchema.infer

export const RoleAssignedObjectPermissionSchema = type({
  role_pk: 'string',
  name: 'string',
  object_permissions: type(RoleObjectPermissionSchema).array(),
  model_permissions: type(RoleModelPermissionSchema).array(),
}).describe('Roles assigned object permission serializer')

export type RoleAssignedObjectPermissionSchema = typeof RoleAssignedObjectPermissionSchema.infer

export const PaginatedRoleAssignedObjectPermissionListSchema = type({
  pagination: PaginationSchema,
  results: type(RoleAssignedObjectPermissionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedRoleAssignedObjectPermissionListSchema =
  typeof PaginatedRoleAssignedObjectPermissionListSchema.infer

export const PaginatedRoleListSchema = type({
  pagination: PaginationSchema,
  results: type(RoleSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedRoleListSchema = typeof PaginatedRoleListSchema.infer

export const SAMLPropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  saml_name: 'string',
  'friendly_name?': 'string | null',
}).describe('SAMLPropertyMapping Serializer')

export type SAMLPropertyMappingSchema = typeof SAMLPropertyMappingSchema.infer

export const PaginatedSAMLPropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(SAMLPropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSAMLPropertyMappingListSchema =
  typeof PaginatedSAMLPropertyMappingListSchema.infer

export const SignatureAlgorithmEnumSchema = type(
  "'http://www.w3.org/2000/09/xmldsig#rsa-sha1' | 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha256' | 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha384' | 'http://www.w3.org/2001/04/xmldsig-more#rsa-sha512' | 'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha1' | 'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha256' | 'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha384' | 'http://www.w3.org/2001/04/xmldsig-more#ecdsa-sha512' | 'http://www.w3.org/2000/09/xmldsig#dsa-sha1'",
)

export type SignatureAlgorithmEnumSchema = typeof SignatureAlgorithmEnumSchema.infer

export const SAMLLogoutMethodsSchema = type(
  "'frontchannel_iframe' | 'frontchannel_native' | 'backchannel'",
)

export type SAMLLogoutMethodsSchema = typeof SAMLLogoutMethodsSchema.infer

export const SAMLNameIDPolicyEnumSchema = type(
  "'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent' | 'urn:oasis:names:tc:SAML:1.1:nameid-format:X509SubjectName' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:WindowsDomainQualifiedName' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:transient' | 'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified'",
)

export type SAMLNameIDPolicyEnumSchema = typeof SAMLNameIDPolicyEnumSchema.infer

export const SAMLProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  acs_url: 'string.url',
  'sls_url?': type('string.url').describe(
    'Single Logout Service URL where the logout response should be sent.',
  ),
  'audience?': type('string').describe(
    'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
  ),
  'issuer_override?': type('string').describe(
    'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
  ),
  'assertion_valid_not_before?': type('string').describe(
    'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
  ),
  'assertion_valid_not_on_or_after?': type('string').describe(
    'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'session_valid_not_on_or_after?': type('string').describe(
    'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'name_id_mapping?': type('string.uuid | null').describe(
    'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
  ),
  'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
    'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Service Provider.',
  ),
  'verification_kp?': type('string.uuid | null').describe(
    "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
    'Block cipher used to encrypt the assertion.',
  ),
  'sign_assertion?': 'boolean',
  'sign_response?': 'boolean',
  'sign_logout_request?': 'boolean',
  'sign_logout_response?': 'boolean',
  'ignore_force_authn?': type('boolean').describe(
    'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
  ),
  'sp_binding?': SAMLBindingsEnumSchema.describe(
    'This determines how authentik sends the response back to the Service Provider.',
  ),
  'sls_binding?': SAMLBindingsEnumSchema.describe(
    'This determines how authentik sends the logout response back to the Service Provider.',
  ),
  'logout_method?': SAMLLogoutMethodsSchema.describe(
    'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
  ),
  'default_relay_state?': type('string').describe(
    'Default relay_state value for IDP-initiated logins',
  ),
  'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
  'jwt_federation_providers?': type('number.integer[]').describe(
    'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
  ),
  url_download_metadata: type('string').describe('Get metadata download URL'),
  url_issuer: type('string').describe('Get Issuer/EntityID URL'),
  url_unified: type('string').describe('Get unified SAML endpoint URL (handles SSO and SLO)'),
  url_unified_init: type('string').describe('Get IdP-initiated SAML URL'),
  url_sso_post: type('string').describe('Get SSO Post URL'),
  url_sso_redirect: type('string').describe('Get SSO Redirect URL'),
  url_sso_init: type('string').describe('Get SSO IDP-Initiated URL'),
  url_slo_post: type('string').describe('Get SLO POST URL'),
  url_slo_redirect: type('string').describe('Get SLO redirect URL'),
}).describe('SAMLProvider Serializer')

export type SAMLProviderSchema = typeof SAMLProviderSchema.infer

export const PaginatedSAMLProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(SAMLProviderSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSAMLProviderListSchema = typeof PaginatedSAMLProviderListSchema.infer

export const SAMLSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: 'string',
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
  'issuer_override?': type('string').describe(
    'Also known as Entity ID. Defaults to the Metadata URL.',
  ),
  url_issuer: type('string').describe(
    'Get the resolved Issuer, falling back to the metadata URL when unset',
  ),
  sso_url: type('string.url').describe('URL that the initial Login request is sent to.'),
  'slo_url?': type('string.url | null').describe(
    'Optional URL if your IDP supports Single-Logout.',
  ),
  'allow_idp_initiated?': type('boolean').describe(
    'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
  ),
  'force_authn?': type('boolean').describe(
    'When enabled, the IdP will re-authenticate the user even if a session exists.',
  ),
  'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
    'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
  ),
  'binding_type?': BindingTypeEnumSchema,
  'verification_kp?': type('string.uuid | null').describe(
    "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
  ),
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Identity Provider.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'temporary_user_delete_after?': type('string').describe(
    "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'signed_assertion?': 'boolean',
  'signed_response?': 'boolean',
}).describe('SAMLSource Serializer')

export type SAMLSourceSchema = typeof SAMLSourceSchema.infer

export const PaginatedSAMLSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(SAMLSourceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSAMLSourceListSchema = typeof PaginatedSAMLSourceListSchema.infer

export const SAMLSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('SAMLSourcePropertyMapping Serializer')

export type SAMLSourcePropertyMappingSchema = typeof SAMLSourcePropertyMappingSchema.infer

export const PaginatedSAMLSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(SAMLSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSAMLSourcePropertyMappingListSchema =
  typeof PaginatedSAMLSourcePropertyMappingListSchema.infer

export const SCIMMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('SCIMMapping Serializer')

export type SCIMMappingSchema = typeof SCIMMappingSchema.infer

export const PaginatedSCIMMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSCIMMappingListSchema = typeof PaginatedSCIMMappingListSchema.infer

export const SCIMProviderGroupSchema = type({
  id: 'string.uuid',
  scim_id: 'string',
  group: 'string.uuid',
  group_obj: PartialGroupSchema,
  provider: 'number.integer',
  attributes: type({ '[string]': 'unknown' }),
}).describe('SCIMProviderGroup Serializer')

export type SCIMProviderGroupSchema = typeof SCIMProviderGroupSchema.infer

export const PaginatedSCIMProviderGroupListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMProviderGroupSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSCIMProviderGroupListSchema = typeof PaginatedSCIMProviderGroupListSchema.infer

export const SCIMAuthenticationModeEnumSchema = type(
  "'token' | 'basic' | 'oauth' | 'oauth_interactive'",
)

export type SCIMAuthenticationModeEnumSchema = typeof SCIMAuthenticationModeEnumSchema.infer

export const SCIMProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  url: type('string').describe('Base URL to SCIM requests, usually ends in /v2'),
  'verify_certificates?': 'boolean',
  'auth_mode?': SCIMAuthenticationModeEnumSchema,
  'auth_basic_user?': type('string').describe('Username used for Basic authentication'),
  'auth_oauth?': type('string.uuid | null').describe('OAuth Source used for authentication'),
  'auth_oauth_params?': type({ '[string]': 'unknown' }).describe(
    'Additional OAuth parameters, such as grant_type',
  ),
  auth_oauth_token_last_updated: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  auth_oauth_token_expires: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  auth_oauth_url_callback: 'string | null',
  auth_oauth_url_start: 'string | null',
  'compatibility_mode?': CompatibilityModeEnumSchema.describe(
    'Alter authentik behavior for vendor-specific SCIM implementations.',
  ),
  'service_provider_config_cache_timeout?': type('string').describe(
    'Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.',
  ),
  'exclude_users_service_account?': 'boolean',
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'sync_page_timeout?': type('string').describe('Timeout for synchronization of a single page'),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
}).describe('SCIMProvider Serializer')

export type SCIMProviderSchema = typeof SCIMProviderSchema.infer

export const PaginatedSCIMProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMProviderSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSCIMProviderListSchema = typeof PaginatedSCIMProviderListSchema.infer

export const SCIMProviderUserSchema = type({
  id: 'string.uuid',
  scim_id: 'string',
  user: 'number.integer',
  user_obj: PartialUserSchema,
  provider: 'number.integer',
  attributes: type({ '[string]': 'unknown' }),
}).describe('SCIMProviderUser Serializer')

export type SCIMProviderUserSchema = typeof SCIMProviderUserSchema.infer

export const PaginatedSCIMProviderUserListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMProviderUserSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSCIMProviderUserListSchema = typeof PaginatedSCIMProviderUserListSchema.infer

export const SCIMSourceGroupSchema = type({
  'id?': 'string',
  external_id: 'string',
  group: 'string.uuid',
  group_obj: PartialGroupSchema,
  source: 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
}).describe('SCIMSourceGroup Serializer')

export type SCIMSourceGroupSchema = typeof SCIMSourceGroupSchema.infer

export const PaginatedSCIMSourceGroupListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMSourceGroupSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSCIMSourceGroupListSchema = typeof PaginatedSCIMSourceGroupListSchema.infer

export const TokenSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  identifier: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'intent?': IntentEnumSchema,
  'user?': 'number.integer',
  user_obj: PartialUserSchema,
  'description?': 'string',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'expiring?': 'boolean',
}).describe('Token Serializer')

export type TokenSchema = typeof TokenSchema.infer

export const SCIMSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  root_url: type('string').describe('Get Root URL'),
  token_obj: TokenSchema,
}).describe('SCIMSource Serializer')

export type SCIMSourceSchema = typeof SCIMSourceSchema.infer

export const PaginatedSCIMSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMSourceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSCIMSourceListSchema = typeof PaginatedSCIMSourceListSchema.infer

export const SCIMSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('SCIMSourcePropertyMapping Serializer')

export type SCIMSourcePropertyMappingSchema = typeof SCIMSourcePropertyMappingSchema.infer

export const PaginatedSCIMSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSCIMSourcePropertyMappingListSchema =
  typeof PaginatedSCIMSourcePropertyMappingListSchema.infer

export const SCIMSourceUserSchema = type({
  'id?': 'string',
  external_id: 'string',
  user: 'number.integer',
  user_obj: PartialUserSchema,
  source: 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
}).describe('SCIMSourceUser Serializer')

export type SCIMSourceUserSchema = typeof SCIMSourceUserSchema.infer

export const PaginatedSCIMSourceUserListSchema = type({
  pagination: PaginationSchema,
  results: type(SCIMSourceUserSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSCIMSourceUserListSchema = typeof PaginatedSCIMSourceUserListSchema.infer

export const SMSDeviceSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
  pk: 'number.integer',
  phone_number: 'string',
  user: PartialUserSchema,
}).describe('Serializer for sms authenticator devices')

export type SMSDeviceSchema = typeof SMSDeviceSchema.infer

export const PaginatedSMSDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(SMSDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSMSDeviceListSchema = typeof PaginatedSMSDeviceListSchema.infer

export const SSFProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  signing_key: type('string.uuid').describe('Key used to sign the SSF Events.'),
  token_obj: TokenSchema,
  'oidc_auth_providers?': 'number.integer[]',
  oidc_auth_providers_obj: type(ProviderSchema).array(),
  ssf_url: 'string | null',
  'event_retention?': 'string',
  'push_verify_certificates?': 'boolean',
}).describe('SSFProvider Serializer')

export type SSFProviderSchema = typeof SSFProviderSchema.infer

export const PaginatedSSFProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(SSFProviderSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSSFProviderListSchema = typeof PaginatedSSFProviderListSchema.infer

export const SSFStreamStatusEnumSchema = type(
  "'enabled' | 'paused' | 'disabled' | 'disabled_deleted'",
)

export type SSFStreamStatusEnumSchema = typeof SSFStreamStatusEnumSchema.infer

export const SSFStreamSchema = type({
  pk: 'string.uuid',
  'status?': SSFStreamStatusEnumSchema,
  provider: 'number.integer',
  provider_obj: SSFProviderSchema,
  delivery_method: DeliveryMethodEnumSchema,
  'endpoint_url?': 'string | null',
  'events_requested?': type(EventsRequestedEnumSchema).array(),
  format: 'string',
  'aud?': 'string[]',
  iss: 'string',
}).describe('SSFStream Serializer')

export type SSFStreamSchema = typeof SSFStreamSchema.infer

export const PaginatedSSFStreamListSchema = type({
  pagination: PaginationSchema,
  results: type(SSFStreamSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSSFStreamListSchema = typeof PaginatedSSFStreamListSchema.infer

export const ScheduleSchema = type({
  id: 'string.uuid',
  identifier: type('string | null').describe('Unique schedule identifier'),
  uid: 'string',
  actor_name: type('string').describe('Dramatiq actor to call'),
  rel_obj_app_label: 'string',
  rel_obj_model: 'string',
  'rel_obj_id?': 'string | null',
  crontab: type('string').describe('When to schedule tasks'),
  'paused?': type('boolean').describe('Pause this schedule'),
  next_run: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: 'string | null',
  last_task_status: type(LastTaskStatusEnumSchema).or('null'),
})

export type ScheduleSchema = typeof ScheduleSchema.infer

export const PaginatedScheduleListSchema = type({
  pagination: PaginationSchema,
  results: type(ScheduleSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedScheduleListSchema = typeof PaginatedScheduleListSchema.infer

export const ScopeMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  scope_name: type('string').describe('Scope name requested by the client'),
  'description?': type('string').describe(
    "Description shown to the user when consenting. If left empty, the user won't be informed.",
  ),
}).describe('ScopeMapping Serializer')

export type ScopeMappingSchema = typeof ScopeMappingSchema.infer

export const PaginatedScopeMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(ScopeMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedScopeMappingListSchema = typeof PaginatedScopeMappingListSchema.infer

export const PaginatedServiceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(ServiceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedServiceConnectionListSchema = typeof PaginatedServiceConnectionListSchema.infer

export const PaginatedSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(SourceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSourceListSchema = typeof PaginatedSourceListSchema.infer

export const ResumeOnMatchFailuresEnumSchema = type("'missing_property'")

export type ResumeOnMatchFailuresEnumSchema = typeof ResumeOnMatchFailuresEnumSchema.infer

export const SourceStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  source: 'string.uuid',
  'resume_timeout?': type('string').describe(
    'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
  ),
  'resume_on_match_failures?': type(ResumeOnMatchFailuresEnumSchema)
    .array()
    .describe('Source matching failure reasons for which the flow should resume.'),
}).describe('SourceStage Serializer')

export type SourceStageSchema = typeof SourceStageSchema.infer

export const PaginatedSourceStageListSchema = type({
  pagination: PaginationSchema,
  results: type(SourceStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedSourceStageListSchema = typeof PaginatedSourceStageListSchema.infer

export const PaginatedStageListSchema = type({
  pagination: PaginationSchema,
  results: type(StageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedStageListSchema = typeof PaginatedStageListSchema.infer

export const StaticDeviceTokenSchema = type({
  token: type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
}).describe("Serializer for static device's tokens")

export type StaticDeviceTokenSchema = typeof StaticDeviceTokenSchema.infer

export const StaticDeviceSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
  token_set: type(StaticDeviceTokenSchema).array(),
  pk: 'number.integer',
  user: PartialUserSchema,
}).describe('Serializer for static authenticator devices')

export type StaticDeviceSchema = typeof StaticDeviceSchema.infer

export const PaginatedStaticDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(StaticDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedStaticDeviceListSchema = typeof PaginatedStaticDeviceListSchema.infer

export const TOTPDeviceSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
  pk: 'number.integer',
  user: PartialUserSchema,
}).describe('Serializer for totp authenticator devices')

export type TOTPDeviceSchema = typeof TOTPDeviceSchema.infer

export const PaginatedTOTPDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(TOTPDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedTOTPDeviceListSchema = typeof PaginatedTOTPDeviceListSchema.infer

export const TaskStatusEnumSchema = type(
  "'waiting_for_dependencies' | 'queued' | 'consumed' | 'preprocess' | 'running' | 'postprocess' | 'rejected' | 'done'",
)

export type TaskStatusEnumSchema = typeof TaskStatusEnumSchema.infer

export const TaskAggregatedStatusEnumSchema = type(
  "'waiting_for_dependencies' | 'queued' | 'consumed' | 'preprocess' | 'running' | 'postprocess' | 'rejected' | 'done' | 'info' | 'warning' | 'error'",
)

export type TaskAggregatedStatusEnumSchema = typeof TaskAggregatedStatusEnumSchema.infer

export const TaskSchema = type({
  'message_id?': 'string.uuid',
  'queue_name?': type('string').describe('Queue name'),
  actor_name: type('string').describe('Dramatiq actor name'),
  'state?': TaskStatusEnumSchema.describe('Task status'),
  'mtime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Task last modified time'),
  'retries?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    )
    .describe('Number of retries'),
  'eta?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Planned execution time'),
  rel_obj_app_label: 'string',
  rel_obj_model: 'string',
  'rel_obj_id?': 'string | null',
  uid: 'string',
  logs: type(LogEventSchema).array(),
  previous_logs: type(LogEventSchema).array(),
  aggregated_status: TaskAggregatedStatusEnumSchema,
  description: 'string | null',
})

export type TaskSchema = typeof TaskSchema.infer

export const PaginatedTaskListSchema = type({
  pagination: PaginationSchema,
  results: type(TaskSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedTaskListSchema = typeof PaginatedTaskListSchema.infer

export const TelegramSourceSchema = type({
  pk: 'string.uuid',
  name: type('string').describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  managed: type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  'user_path_template?': 'string',
  'icon?': 'string',
  icon_url: 'string | null',
  icon_themed_urls: type(ThemedUrlsSchema).or('null'),
  bot_username: type('string').describe('Telegram bot username'),
  'request_message_access?': type('boolean').describe(
    'Request access to send messages from your bot.',
  ),
  pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
}).describe('Source Serializer')

export type TelegramSourceSchema = typeof TelegramSourceSchema.infer

export const PaginatedTelegramSourceListSchema = type({
  pagination: PaginationSchema,
  results: type(TelegramSourceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedTelegramSourceListSchema = typeof PaginatedTelegramSourceListSchema.infer

export const TelegramSourcePropertyMappingSchema = type({
  pk: 'string.uuid',
  'managed?': type('string | null').describe(
    'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
  ),
  name: 'string',
  expression: 'string',
  component: type('string').describe(
    "Get object's component so that we know how to edit the object",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
}).describe('TelegramSourcePropertyMapping Serializer')

export type TelegramSourcePropertyMappingSchema = typeof TelegramSourcePropertyMappingSchema.infer

export const PaginatedTelegramSourcePropertyMappingListSchema = type({
  pagination: PaginationSchema,
  results: type(TelegramSourcePropertyMappingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedTelegramSourcePropertyMappingListSchema =
  typeof PaginatedTelegramSourcePropertyMappingListSchema.infer

export const PaginatedTokenListSchema = type({
  pagination: PaginationSchema,
  results: type(TokenSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedTokenListSchema = typeof PaginatedTokenListSchema.infer

export const TokenModelSchema = type({
  pk: 'number.integer',
  provider: ProviderSchema,
  user: UserSchema,
  is_expired: type('boolean').describe('Check if token is expired yet.'),
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  scope: 'string[]',
  id_token: type('string').describe("Get the token's id_token as JSON String"),
  'revoked?': 'boolean',
}).describe('Serializer for BaseGrantModel and RefreshToken')

export type TokenModelSchema = typeof TokenModelSchema.infer

export const PaginatedTokenModelListSchema = type({
  pagination: PaginationSchema,
  results: type(TokenModelSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedTokenModelListSchema = typeof PaginatedTokenModelListSchema.infer

export const UniquePasswordPolicySchema = type({
  pk: 'string.uuid',
  name: 'string',
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  component: type('string').describe('Get object component so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  bound_to: type('number.integer').describe('Return objects policy is bound to'),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'password_field?': type('string').describe(
    'Field key to check, field keys defined in Prompt stages are available.',
  ),
  'num_historical_passwords?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Number of passwords to check against.',
  ),
}).describe('Password Uniqueness Policy Serializer')

export type UniquePasswordPolicySchema = typeof UniquePasswordPolicySchema.infer

export const PaginatedUniquePasswordPolicyListSchema = type({
  pagination: PaginationSchema,
  results: type(UniquePasswordPolicySchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUniquePasswordPolicyListSchema =
  typeof PaginatedUniquePasswordPolicyListSchema.infer

export const UserConsentSchema = type({
  pk: 'number.integer',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'expiring?': 'boolean',
  user: UserSchema,
  application: ApplicationSchema,
  'permissions?': 'string',
}).describe('UserConsent Serializer')

export type UserConsentSchema = typeof UserConsentSchema.infer

export const PaginatedUserConsentListSchema = type({
  pagination: PaginationSchema,
  results: type(UserConsentSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserConsentListSchema = typeof PaginatedUserConsentListSchema.infer

export const UserDeleteStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
}).describe('UserDeleteStage Serializer')

export type UserDeleteStageSchema = typeof UserDeleteStageSchema.infer

export const PaginatedUserDeleteStageListSchema = type({
  pagination: PaginationSchema,
  results: type(UserDeleteStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserDeleteStageListSchema = typeof PaginatedUserDeleteStageListSchema.infer

export const UserExpirationRuleGroupSchema = type({ pk: 'string.uuid', name: 'string' }).describe(
  "Base serializer class which doesn't implement create/update methods",
)

export type UserExpirationRuleGroupSchema = typeof UserExpirationRuleGroupSchema.infer

export const UserExpirationRuleSchema = type({
  'pk?': 'string.uuid',
  pbm_uuid: 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
  'activity_basis?': ActivityBasisEnumSchema.describe(
    'Measure inactivity from the last login or successful user activity.',
  ),
  'group?': type('string.uuid | null').describe(
    'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
  ),
  group_obj: UserExpirationRuleGroupSchema,
  'user_types?': type(UserTypeEnumSchema)
    .array()
    .describe('Only expire users of these types. Service accounts are excluded by default.'),
  'inactivity_duration?': type('string').describe(
    'How long a user may be inactive before they are expired.',
  ),
  'action?': OffboardingActionEnumSchema,
  'revoke_sessions?': 'boolean',
  'revoke_tokens?': 'boolean',
  'warn_before?': type('string | null').describe(
    'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
  ),
  'notification_transports?': type('string.uuid[]').describe(
    'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  'exclude_superusers?': type('boolean').describe('Never expire members of a superuser group.'),
  'policy_engine_mode?': PolicyEngineModeSchema,
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type UserExpirationRuleSchema = typeof UserExpirationRuleSchema.infer

export const PaginatedUserExpirationRuleListSchema = type({
  pagination: PaginationSchema,
  results: type(UserExpirationRuleSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserExpirationRuleListSchema =
  typeof PaginatedUserExpirationRuleListSchema.infer

export const UserKerberosSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('User source connection')

export type UserKerberosSourceConnectionSchema = typeof UserKerberosSourceConnectionSchema.infer

export const PaginatedUserKerberosSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserKerberosSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserKerberosSourceConnectionListSchema =
  typeof PaginatedUserKerberosSourceConnectionListSchema.infer

export const UserLDAPSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  user_obj: PartialUserSchema,
}).describe('User source connection')

export type UserLDAPSourceConnectionSchema = typeof UserLDAPSourceConnectionSchema.infer

export const PaginatedUserLDAPSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserLDAPSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserLDAPSourceConnectionListSchema =
  typeof PaginatedUserLDAPSourceConnectionListSchema.infer

export const PaginatedUserListSchema = type({
  pagination: PaginationSchema,
  results: type(UserSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserListSchema = typeof PaginatedUserListSchema.infer

export const UserLoginStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'session_duration?': type('string').describe(
    'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
  ),
  'terminate_other_sessions?': type('boolean').describe(
    'Terminate all other sessions of the user logging in.',
  ),
  'remember_me_offset?': type('string').describe(
    'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
  ),
  'network_binding?': NetworkBindingEnumSchema.describe(
    'Bind sessions created by this stage to the configured network',
  ),
  'geoip_binding?': GeoipBindingEnumSchema.describe(
    'Bind sessions created by this stage to the configured GeoIP location',
  ),
  'remember_device?': type('string').describe(
    'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
  ),
}).describe('UserLoginStage Serializer')

export type UserLoginStageSchema = typeof UserLoginStageSchema.infer

export const PaginatedUserLoginStageListSchema = type({
  pagination: PaginationSchema,
  results: type(UserLoginStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserLoginStageListSchema = typeof PaginatedUserLoginStageListSchema.infer

export const UserLogoutStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
}).describe('UserLogoutStage Serializer')

export type UserLogoutStageSchema = typeof UserLogoutStageSchema.infer

export const PaginatedUserLogoutStageListSchema = type({
  pagination: PaginationSchema,
  results: type(UserLogoutStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserLogoutStageListSchema = typeof PaginatedUserLogoutStageListSchema.infer

export const UserOAuthSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('User source connection')

export type UserOAuthSourceConnectionSchema = typeof UserOAuthSourceConnectionSchema.infer

export const PaginatedUserOAuthSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserOAuthSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserOAuthSourceConnectionListSchema =
  typeof PaginatedUserOAuthSourceConnectionListSchema.infer

export const PartialUserExpirationRuleSchema = type({ pk: 'string.uuid', name: 'string' }).describe(
  "Base serializer class which doesn't implement create/update methods",
)

export type PartialUserExpirationRuleSchema = typeof PartialUserExpirationRuleSchema.infer

export const UserOffboardingSchema = type({
  id: 'string.uuid',
  user: 'number.integer',
  user_obj: PartialUserSchema,
  scheduled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Absolute time at which the offboarding action is executed.'),
  'action?': OffboardingActionEnumSchema,
  'revoke_sessions?': type('boolean').describe(
    "Revoke all of the user's sessions when offboarding.",
  ),
  'revoke_tokens?': type('boolean').describe("Revoke all of the user's tokens when offboarding."),
  status: OffboardingStatusEnumSchema,
  created_by_obj: PartialUserSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  executed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  rule: 'string.uuid | null',
  rule_obj: PartialUserExpirationRuleSchema,
  generated: 'boolean',
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type UserOffboardingSchema = typeof UserOffboardingSchema.infer

export const PaginatedUserOffboardingListSchema = type({
  pagination: PaginationSchema,
  results: type(UserOffboardingSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserOffboardingListSchema = typeof PaginatedUserOffboardingListSchema.infer

export const UserPlexSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('User source connection')

export type UserPlexSourceConnectionSchema = typeof UserPlexSourceConnectionSchema.infer

export const PaginatedUserPlexSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserPlexSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserPlexSourceConnectionListSchema =
  typeof PaginatedUserPlexSourceConnectionListSchema.infer

export const UserSAMLSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('User source connection')

export type UserSAMLSourceConnectionSchema = typeof UserSAMLSourceConnectionSchema.infer

export const PaginatedUserSAMLSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserSAMLSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserSAMLSourceConnectionListSchema =
  typeof PaginatedUserSAMLSourceConnectionListSchema.infer

export const UserSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('User source connection')

export type UserSourceConnectionSchema = typeof UserSourceConnectionSchema.infer

export const PaginatedUserSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserSourceConnectionListSchema =
  typeof PaginatedUserSourceConnectionListSchema.infer

export const UserTelegramSourceConnectionSchema = type({
  pk: 'number.integer',
  user: 'number.integer',
  source: 'string.uuid',
  source_obj: SourceSchema,
  identifier: 'string',
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  last_updated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('User source connection')

export type UserTelegramSourceConnectionSchema = typeof UserTelegramSourceConnectionSchema.infer

export const PaginatedUserTelegramSourceConnectionListSchema = type({
  pagination: PaginationSchema,
  results: type(UserTelegramSourceConnectionSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserTelegramSourceConnectionListSchema =
  typeof PaginatedUserTelegramSourceConnectionListSchema.infer

export const UserCreationModeEnumSchema = type(
  "'never_create' | 'create_when_required' | 'always_create'",
)

export type UserCreationModeEnumSchema = typeof UserCreationModeEnumSchema.infer

export const UserWriteStageSchema = type({
  pk: 'string.uuid',
  name: 'string',
  component: type('string').describe('Get object type so that we know how to edit the object'),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  flow_set: type(FlowSetSchema).array(),
  'user_creation_mode?': UserCreationModeEnumSchema,
  'create_users_as_inactive?': type('boolean').describe(
    'When set, newly created users are inactive and cannot login.',
  ),
  'create_users_group?': type('string.uuid | null').describe(
    'Optionally add newly created users to this group.',
  ),
  'user_type?': UserTypeEnumSchema,
  'user_path_template?': 'string',
}).describe('UserWriteStage Serializer')

export type UserWriteStageSchema = typeof UserWriteStageSchema.infer

export const PaginatedUserWriteStageListSchema = type({
  pagination: PaginationSchema,
  results: type(UserWriteStageSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedUserWriteStageListSchema = typeof PaginatedUserWriteStageListSchema.infer

export const WSFedSAMLVersionEnumSchema = type("'1.1' | '2.0'")

export type WSFedSAMLVersionEnumSchema = typeof WSFedSAMLVersionEnumSchema.infer

export const WSFederationProviderSchema = type({
  pk: 'number.integer',
  name: 'string',
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  component: type('string').describe('Get object component so that we know how to edit the object'),
  assigned_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_application_name: type('string | null').describe("Application's display Name."),
  assigned_backchannel_application_slug: type('string | null').describe(
    'Internal application name, used in URLs.',
  ),
  assigned_backchannel_application_name: type('string | null').describe(
    "Application's display Name.",
  ),
  verbose_name: type('string').describe("Return object's verbose_name"),
  verbose_name_plural: type('string').describe("Return object's plural verbose_name"),
  meta_model_name: type('string').describe('Return internal model name'),
  reply_url: 'string.url',
  wtrealm: 'string',
  'assertion_valid_not_before?': type('string').describe(
    'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
  ),
  'assertion_valid_not_on_or_after?': type('string').describe(
    'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'session_valid_not_on_or_after?': type('string').describe(
    'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
  ),
  'name_id_mapping?': type('string.uuid | null').describe(
    'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
  ),
  'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
    'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
  ),
  'saml_version?': WSFedSAMLVersionEnumSchema.describe(
    'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Service Provider.',
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
    'Block cipher used to encrypt the assertion.',
  ),
  'sign_assertion?': 'boolean',
  'sign_logout_request?': 'boolean',
  'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
  url_download_metadata: type('string').describe('Get metadata download URL'),
  url_wsfed: type('string').describe('Get WS-Fed url'),
  url_issuer: type('string').describe('Get Issuer/EntityID URL'),
}).describe('WSFederationProvider Serializer')

export type WSFederationProviderSchema = typeof WSFederationProviderSchema.infer

export const PaginatedWSFederationProviderListSchema = type({
  pagination: PaginationSchema,
  results: type(WSFederationProviderSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedWSFederationProviderListSchema =
  typeof PaginatedWSFederationProviderListSchema.infer

export const WebAuthnDeviceSchema = type({
  pk: 'number.integer',
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  created_on: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  device_type: type(WebAuthnDeviceTypeSchema).or('null'),
  aaguid: 'string',
  user: PartialUserSchema,
}).describe('Serializer for WebAuthn authenticator devices')

export type WebAuthnDeviceSchema = typeof WebAuthnDeviceSchema.infer

export const PaginatedWebAuthnDeviceListSchema = type({
  pagination: PaginationSchema,
  results: type(WebAuthnDeviceSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedWebAuthnDeviceListSchema = typeof PaginatedWebAuthnDeviceListSchema.infer

export const PaginatedWebAuthnDeviceTypeListSchema = type({
  pagination: PaginationSchema,
  results: type(WebAuthnDeviceTypeSchema).array(),
  autocomplete: AutocompleteSchema,
})

export type PaginatedWebAuthnDeviceTypeListSchema =
  typeof PaginatedWebAuthnDeviceTypeListSchema.infer

export const PasswordExpiryPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  days: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deny_only?': 'boolean',
}).describe('Password Expiry Policy Serializer')

export type PasswordExpiryPolicyRequestSchema = typeof PasswordExpiryPolicyRequestSchema.infer

export const PasswordPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'password_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field key to check, field keys defined in Prompt stages are available.'),
  'amount_digits?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_uppercase?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_lowercase?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_symbols?': 'number.integer >= 0 & number.integer <= 2147483647',
  'length_min?': 'number.integer >= 0 & number.integer <= 2147483647',
  'symbol_charset?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'error_message?': 'string',
  'check_static_rules?': 'boolean',
  'check_have_i_been_pwned?': 'boolean',
  'check_zxcvbn?': 'boolean',
  'hibp_allowed_count?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'How many times the password hash is allowed to be on haveibeenpwned',
  ),
  'zxcvbn_score_threshold?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'If the zxcvbn score is equal or less than this value, the policy will fail.',
  ),
}).describe('Password Policy Serializer')

export type PasswordPolicyRequestSchema = typeof PasswordPolicyRequestSchema.infer

export const PasswordStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  backends: type(BackendsEnumSchema)
    .array()
    .describe('Selection of backends to test the password against.'),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'failed_attempts_before_cancel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
  ),
  'failed_attempts_before_lockout?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
  ),
  'last_attempt_warning_message?': type('string').describe(
    'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
  ),
  'lockout_message?': type('string').describe(
    "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
  ),
  'allow_show_password?': type('boolean').describe(
    "When enabled, provides a 'show password' button with the password input field.",
  ),
}).describe('PasswordStage Serializer')

export type PasswordStageRequestSchema = typeof PasswordStageRequestSchema.infer

export const PatchedAccountLockdownStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'deactivate_user?': type('boolean').describe(
    'Deactivate the user account (set is_active to False)',
  ),
  'set_unusable_password?': type('boolean').describe('Set an unusable password for the user'),
  'delete_sessions?': type('boolean').describe('Delete all active sessions for the user'),
  'revoke_tokens?': type('boolean').describe(
    'Revoke all tokens for the user (API, app password, recovery, verification, OAuth)',
  ),
  'self_service_completion_flow?': type('string.uuid | null').describe(
    "Flow to redirect users to after self-service lockdown. This flow should not require authentication since the user's session is deleted.",
  ),
}).describe('AccountLockdownStage Serializer')

export type PatchedAccountLockdownStageRequestSchema =
  typeof PatchedAccountLockdownStageRequestSchema.infer

export const PatchedAgentConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'snapshot_expiry?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth_session_duration?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth_terminate_session_on_expiry?': 'boolean',
  'refresh_interval?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authorization_flow?': 'string.uuid | null',
  'nss_uid_offset?': 'number.integer >= 0 & number.integer <= 2147483647',
  'nss_gid_offset?': 'number.integer >= 0 & number.integer <= 2147483647',
  'challenge_key?': 'string.uuid | null',
  'challenge_idle_timeout?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'challenge_trigger_check_in?': 'boolean',
  'jwt_federation_providers?': 'number.integer[]',
})

export type PatchedAgentConnectorRequestSchema = typeof PatchedAgentConnectorRequestSchema.infer

export const PatchedAgentRequestSchema = type({
  'username?': type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type PatchedAgentRequestSchema = typeof PatchedAgentRequestSchema.infer

export const PatchedAppleIndependentSecureEnclaveRequestSchema = type({
  'uuid?': 'string.uuid',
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
})

export type PatchedAppleIndependentSecureEnclaveRequestSchema =
  typeof PatchedAppleIndependentSecureEnclaveRequestSchema.infer

export const PatchedApplicationEntitlementRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'app?': 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
}).describe('ApplicationEntitlement Serializer')

export type PatchedApplicationEntitlementRequestSchema =
  typeof PatchedApplicationEntitlementRequestSchema.infer

export const PatchedApplicationRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Application's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal application name, used in URLs.'),
  'provider?': 'number.integer | null',
  'backchannel_providers?': 'number.integer[]',
  'open_in_new_tab?': type('boolean').describe('Open launch URL in a new browser tab or window.'),
  'meta_launch_url?': 'string.url',
  'meta_icon?': 'string',
  'meta_description?': 'string',
  'meta_publisher?': 'string',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'group?': 'string',
  'meta_hide?': type('boolean').describe(
    "Hide this application from the user's My applications page.",
  ),
}).describe('Application Serializer')

export type PatchedApplicationRequestSchema = typeof PatchedApplicationRequestSchema.infer

export const PatchedAuthenticatorDuoStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'client_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'api_hostname?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'admin_integration_key?': 'string',
  'admin_secret_key?': 'string',
}).describe('AuthenticatorDuoStage Serializer')

export type PatchedAuthenticatorDuoStageRequestSchema =
  typeof PatchedAuthenticatorDuoStageRequestSchema.infer

export const PatchedAuthenticatorEmailStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'use_global_settings?': type('boolean').describe(
    'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
  ),
  'host?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string',
  'password?': 'string',
  'use_tls?': 'boolean',
  'use_ssl?': 'boolean',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'from_address?': type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
  'subject?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'token_expiry?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
  'template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('AuthenticatorEmailStage Serializer')

export type PatchedAuthenticatorEmailStageRequestSchema =
  typeof PatchedAuthenticatorEmailStageRequestSchema.infer

export const PatchedAuthenticatorEndpointGDTCStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'credentials?': type({ '[string]': 'unknown' }),
}).describe('AuthenticatorEndpointGDTCStage Serializer')

export type PatchedAuthenticatorEndpointGDTCStageRequestSchema =
  typeof PatchedAuthenticatorEndpointGDTCStageRequestSchema.infer

export const PatchedAuthenticatorSMSStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'provider?': ProviderEnumSchema,
  'from_number?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'account_sid?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'auth_password?': 'string',
  'auth_type?': AuthTypeEnumSchema,
  'verify_only?': type('boolean').describe(
    'When enabled, the Phone number is only used during enrollment to verify the users authenticity. Only a hash of the phone number is saved to ensure it is not reused in the future.',
  ),
  'mapping?': type('string.uuid | null').describe(
    'Optionally modify the payload being sent to custom providers.',
  ),
}).describe('AuthenticatorSMSStage Serializer')

export type PatchedAuthenticatorSMSStageRequestSchema =
  typeof PatchedAuthenticatorSMSStageRequestSchema.infer

export const PatchedAuthenticatorStaticStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'token_count?': 'number.integer >= 0 & number.integer <= 2147483647',
  'token_length?': 'number.integer >= 0 & number.integer <= 100',
}).describe('AuthenticatorStaticStage Serializer')

export type PatchedAuthenticatorStaticStageRequestSchema =
  typeof PatchedAuthenticatorStaticStageRequestSchema.infer

export const PatchedAuthenticatorTOTPStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'digits?': DigitsEnumSchema,
}).describe('AuthenticatorTOTPStage Serializer')

export type PatchedAuthenticatorTOTPStageRequestSchema =
  typeof PatchedAuthenticatorTOTPStageRequestSchema.infer

export const PatchedAuthenticatorValidateStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'not_configured_action?': NotConfiguredActionEnumSchema,
  'device_classes?': type(DeviceClassesEnumSchema)
    .array()
    .describe('Device classes which can be used to authenticate'),
  'configuration_stages?': type('string.uuid[]').describe(
    "Stages used to configure Authenticator when user doesn't have any compatible devices. After this configuration Stage passes, the user is not prompted again.",
  ),
  'last_auth_threshold?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "If any of the user's device has been used within this threshold, this stage will be skipped",
    ),
  'webauthn_user_verification?': UserVerificationEnumSchema.describe(
    'Enforce user verification for WebAuthn devices.',
  ),
  'webauthn_hints?': type(WebAuthnHintEnumSchema).array(),
  'webauthn_additional_accepted_origins?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe('Additional trusted origins for WebAuthn authentication. Matched exactly.'),
  'webauthn_allowed_device_types?': 'string.uuid[]',
  'email_otp_throttling_factor?': 'number',
  'sms_otp_throttling_factor?': 'number',
  'totp_otp_throttling_factor?': 'number',
  'static_otp_throttling_factor?': 'number',
}).describe('AuthenticatorValidateStage Serializer')

export type PatchedAuthenticatorValidateStageRequestSchema =
  typeof PatchedAuthenticatorValidateStageRequestSchema.infer

export const PatchedAuthenticatorWebAuthnStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'friendly_name?': 'string',
  'user_verification?': UserVerificationEnumSchema,
  'authenticator_attachment?': type(AuthenticatorAttachmentEnumSchema).or('null'),
  'resident_key_requirement?': UserVerificationEnumSchema,
  'hints?': type(WebAuthnHintEnumSchema).array(),
  'additional_accepted_origins?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe('Additional trusted origins for WebAuthn registration. Matched exactly.'),
  'device_type_restrictions?': 'string.uuid[]',
  'max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
}).describe('AuthenticatorWebAuthnStage Serializer')

export type PatchedAuthenticatorWebAuthnStageRequestSchema =
  typeof PatchedAuthenticatorWebAuthnStageRequestSchema.infer

export const PatchedBlueprintInstanceRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'path?': 'string',
  'context?': type({ '[string]': 'unknown' }),
  'enabled?': 'boolean',
  'content?': 'string',
}).describe('Info about a single blueprint instance file')

export type PatchedBlueprintInstanceRequestSchema =
  typeof PatchedBlueprintInstanceRequestSchema.infer

export const PatchedBrandRequestSchema = type({
  'domain?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Domain that activates this brand. Can be a superset, i.e. `a.b` for `aa.b` and `ba.b`',
    ),
  'default?': 'boolean',
  'branding_title?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_logo?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_favicon?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_custom_css?': 'string',
  'branding_default_flow_background?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'branding_map_tiles?': type('string').describe(
    'URL template for the vector tile source used by the events map. Supports XYZ templates with {z}, {x} and {y} placeholders, or pmtiles:// archive URLs. When empty, the frontend uses the bundled hexworld basemap. This value is part of the brand information served to unauthenticated clients; do not embed API keys or other credentials in it.',
  ),
  'flow_authentication?': 'string.uuid | null',
  'flow_user_switch?': 'string.uuid | null',
  'flow_invalidation?': 'string.uuid | null',
  'flow_recovery?': 'string.uuid | null',
  'flow_unenrollment?': 'string.uuid | null',
  'flow_user_settings?': 'string.uuid | null',
  'flow_device_code?': 'string.uuid | null',
  'flow_lockdown?': 'string.uuid | null',
  'flow_request?': 'string.uuid | null',
  'default_application?': type('string.uuid | null').describe(
    'When set, external users will be redirected to this application after authenticating.',
  ),
  'web_certificate?': type('string.uuid | null').describe(
    'Web Certificate used by the authentik Core webserver.',
  ),
  'client_certificates?': type('string.uuid[]').describe(
    'Certificates used for client authentication.',
  ),
  'attributes?': type({ '[string]': 'unknown' }),
}).describe('Brand Serializer')

export type PatchedBrandRequestSchema = typeof PatchedBrandRequestSchema.infer

export const PatchedCaptchaStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'public_key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Public key, acquired your captcha Provider.'),
  'private_key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Private key, acquired your captcha Provider.'),
  'js_url?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'api_url?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'request_content_type?': RequestContentTypeEnumSchema,
  'interactive?': 'boolean',
  'score_min_threshold?': 'number',
  'score_max_threshold?': 'number',
  'error_on_invalid_score?': type('boolean').describe(
    'When enabled and the received captcha score is outside of the given threshold, the stage will show an error message. When not enabled, the flow will continue, but the data from the captcha will be available in the context for policy decisions',
  ),
}).describe('CaptchaStage Serializer')

export type PatchedCaptchaStageRequestSchema = typeof PatchedCaptchaStageRequestSchema.infer

export const PatchedCertificateKeyPairRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'certificate_data?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('PEM-encoded Certificate data'),
  'key_data?': type('string').describe(
    'Optional Private Key. If this is set, you can use this keypair for encryption.',
  ),
}).describe('CertificateKeyPair Serializer')

export type PatchedCertificateKeyPairRequestSchema =
  typeof PatchedCertificateKeyPairRequestSchema.infer

export const PatchedConnectionTokenRequestSchema = type({
  'pk?': 'string.uuid',
  'provider?': 'number.integer',
  'device?': 'string.uuid',
}).describe('ConnectionToken Serializer')

export type PatchedConnectionTokenRequestSchema = typeof PatchedConnectionTokenRequestSchema.infer

export const PatchedConsentStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'mode?': ConsentModeEnumSchema,
  'consent_expire_in?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Offset after which consent expires. (Format: hours=1;minutes=2;seconds=3).'),
}).describe('ConsentStage Serializer')

export type PatchedConsentStageRequestSchema = typeof PatchedConsentStageRequestSchema.infer

export const PatchedCustomPermissionRequestSchema = type({
  'codename?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'model?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
})

export type PatchedCustomPermissionRequestSchema = typeof PatchedCustomPermissionRequestSchema.infer

export const PatchedDenyStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'deny_message?': 'string',
}).describe('DenyStage Serializer')

export type PatchedDenyStageRequestSchema = typeof PatchedDenyStageRequestSchema.infer

export const PatchedDeviceAccessGroupRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
})

export type PatchedDeviceAccessGroupRequestSchema =
  typeof PatchedDeviceAccessGroupRequestSchema.infer

export const PatchedDeviceUserBindingRequestSchema = type({
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  'target?': 'string.uuid',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
  'is_primary?': 'boolean',
}).describe('PolicyBinding Serializer')

export type PatchedDeviceUserBindingRequestSchema =
  typeof PatchedDeviceUserBindingRequestSchema.infer

export const PatchedDockerServiceConnectionRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  'url?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "Can be in the format of 'unix://<path>' when connecting to a local docker daemon, or 'https://<hostname>:2376' when connecting to a remote system.",
    ),
  'tls_verification?': type('string.uuid | null').describe(
    "CA which the endpoint's Certificate is verified against. Can be left empty for no validation.",
  ),
  'tls_authentication?': type('string.uuid | null').describe(
    'Certificate/Key used for authentication. Can be left empty for no authentication.',
  ),
}).describe('DockerServiceConnection Serializer')

export type PatchedDockerServiceConnectionRequestSchema =
  typeof PatchedDockerServiceConnectionRequestSchema.infer

export const PatchedDummyPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'result?': 'boolean',
  'wait_min?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'wait_max?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe('Dummy Policy Serializer')

export type PatchedDummyPolicyRequestSchema = typeof PatchedDummyPolicyRequestSchema.infer

export const PatchedDummyStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'throw_error?': 'boolean',
}).describe('DummyStage Serializer')

export type PatchedDummyStageRequestSchema = typeof PatchedDummyStageRequestSchema.infer

export const PatchedDuoDeviceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
}).describe('Serializer for Duo authenticator devices')

export type PatchedDuoDeviceRequestSchema = typeof PatchedDuoDeviceRequestSchema.infer

export const PatchedEmailDeviceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
}).describe('Serializer for email authenticator devices')

export type PatchedEmailDeviceRequestSchema = typeof PatchedEmailDeviceRequestSchema.infer

export const PatchedEmailStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'use_global_settings?': type('boolean').describe(
    'When enabled, global Email connection settings will be used and connection settings below will be ignored.',
  ),
  'host?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'username?': 'string',
  'password?': 'string',
  'use_tls?': 'boolean',
  'use_ssl?': 'boolean',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'from_address?': type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
  'token_expiry?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Time the token sent is valid (Format: hours=3,minutes=17,seconds=300).'),
  'subject?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'activate_user_on_success?': type('boolean').describe('Activate users upon completion of stage.'),
  'recovery_max_attempts?': 'number.integer >= 0 & number.integer <= 2147483647',
  'recovery_cache_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The time window used to count recent account recovery attempts. If the number of attempts exceed recovery_max_attempts within this period, further attempts will be rate-limited. (Format: hours=1;minutes=2;seconds=3).',
    ),
}).describe('EmailStage Serializer')

export type PatchedEmailStageRequestSchema = typeof PatchedEmailStageRequestSchema.infer

export const PatchedEndpointDeviceRequestSchema = type({
  'device_uuid?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'access_group?': 'string.uuid | null',
  'access_group_obj?': DeviceAccessGroupRequestSchema,
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'attributes?': type({ '[string]': 'unknown' }),
  'rac?': type(RACConnectionOverrideRequestSchema).or('null'),
})

export type PatchedEndpointDeviceRequestSchema = typeof PatchedEndpointDeviceRequestSchema.infer

export const PatchedEndpointStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'connector?': 'string.uuid',
  'mode?': StageModeEnumSchema,
}).describe('EndpointStage Serializer')

export type PatchedEndpointStageRequestSchema = typeof PatchedEndpointStageRequestSchema.infer

export const PatchedEnrollmentTokenRequestSchema = type({
  'device_group?': 'string.uuid | null',
  'connector?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expiring?': 'boolean',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type PatchedEnrollmentTokenRequestSchema = typeof PatchedEnrollmentTokenRequestSchema.infer

export const PatchedEventMatcherPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'action?': type(EventActionsSchema)
    .or('null')
    .describe(
      'Match created events with this action type. When left empty, all action types will be matched.',
    ),
  'client_ip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      "Matches Event's Client IP (strict matching, for network matching use an Expression Policy)",
    ),
  'app?': type(AppEnumSchema)
    .or('null')
    .describe(
      'Match events created by selected application. When left empty, all applications are matched.',
    ),
  'model?': type(ModelEnumSchema)
    .or('null')
    .describe(
      "Match events created by selected model. When left empty, all models are matched. When an app is selected, all the application's models are matched.",
    ),
  'query?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
}).describe('Event Matcher Policy Serializer')

export type PatchedEventMatcherPolicyRequestSchema =
  typeof PatchedEventMatcherPolicyRequestSchema.infer

export const PatchedEventRequestSchema = type({
  'user?': type({ '[string]': 'unknown' }),
  'action?': EventActionsSchema,
  'app?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'context?': type({ '[string]': 'unknown' }),
  'client_ip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'brand?': type({ '[string]': 'unknown' }),
}).describe('Event Serializer')

export type PatchedEventRequestSchema = typeof PatchedEventRequestSchema.infer

export const PatchedExpressionPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Membership Policy Serializer')

export type PatchedExpressionPolicyRequestSchema = typeof PatchedExpressionPolicyRequestSchema.infer

export const PatchedFleetConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  'token?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'headers_mapping?': type('string.uuid | null').describe(
    'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
  ),
  'map_users?': 'boolean',
  'map_teams_access_group?': 'boolean',
}).describe('FleetConnector Serializer')

export type PatchedFleetConnectorRequestSchema = typeof PatchedFleetConnectorRequestSchema.infer

export const PatchedFlowRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Visible in the URL.'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Shown as the Title in Flow pages.'),
  'designation?': FlowDesignationEnumSchema.describe(
    'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
  ),
  'background?': type('string').describe('Background shown during execution'),
  'policy_engine_mode?': PolicyEngineModeSchema,
  'compatibility_mode?': type('boolean').describe(
    'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
  ),
  'layout?': FlowLayoutEnumSchema,
  'denied_action?': DeniedActionEnumSchema.describe(
    'Configure what should happen when a flow denies access to a user.',
  ),
  'authentication?': AuthenticationEnumSchema.describe(
    'Required level of authentication and authorization to access a flow.',
  ),
}).describe('Flow Serializer')

export type PatchedFlowRequestSchema = typeof PatchedFlowRequestSchema.infer

export const PatchedFlowStageBindingRequestSchema = type({
  'target?': 'string.uuid',
  'stage?': 'string.uuid',
  'evaluate_on_plan?': type('boolean').describe(
    'Evaluate policies during the Flow planning process.',
  ),
  're_evaluate_policies?': type('boolean').describe(
    'Evaluate policies when the Stage is presented to the user.',
  ),
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'invalid_response_action?': InvalidResponseActionEnumSchema.describe(
    'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
  ),
}).describe('FlowStageBinding Serializer')

export type PatchedFlowStageBindingRequestSchema = typeof PatchedFlowStageBindingRequestSchema.infer

export const PatchedGeoIPPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'asns?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'countries?': type(type(CountryCodeEnumSchema).array()).and(type('unknown[] <= 249')),
  'check_history_distance?': 'boolean',
  'history_max_distance_km?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow(
      (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
    ),
  'distance_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
  'history_login_count?': 'number.integer >= 0 & number.integer <= 2147483647',
  'check_impossible_travel?': 'boolean',
  'impossible_tolerance_km?': 'number.integer >= 0 & number.integer <= 2147483647',
}).describe('GeoIP Policy Serializer')

export type PatchedGeoIPPolicyRequestSchema = typeof PatchedGeoIPPolicyRequestSchema.infer

export const PatchedGoogleChromeConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'credentials?': type({ '[string]': 'unknown' }),
}).describe('GoogleChromeConnector Serializer')

export type PatchedGoogleChromeConnectorRequestSchema =
  typeof PatchedGoogleChromeConnectorRequestSchema.infer

export const PatchedGoogleEndpointDeviceRequestSchema = type({
  'pk?': 'string.uuid',
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
}).describe('Serializer for Endpoint authenticator devices')

export type PatchedGoogleEndpointDeviceRequestSchema =
  typeof PatchedGoogleEndpointDeviceRequestSchema.infer

export const PatchedGoogleWorkspaceProviderMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('GoogleWorkspaceProviderMapping Serializer')

export type PatchedGoogleWorkspaceProviderMappingRequestSchema =
  typeof PatchedGoogleWorkspaceProviderMappingRequestSchema.infer

export const PatchedGoogleWorkspaceProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  'delegated_subject?': type('string.email')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
  'credentials?': type({ '[string]': 'unknown' }),
  'scopes?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'exclude_users_service_account?': 'boolean',
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'user_delete_action?': OutgoingSyncDeleteActionSchema,
  'group_delete_action?': OutgoingSyncDeleteActionSchema,
  'default_group_email_domain?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'sync_page_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timeout for synchronization of a single page'),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
}).describe('GoogleWorkspaceProvider Serializer')

export type PatchedGoogleWorkspaceProviderRequestSchema =
  typeof PatchedGoogleWorkspaceProviderRequestSchema.infer

export const PatchedGrantRequestFulfillRequestSchema = type({
  'data?': type({ '[string]': 'unknown' }),
  'status?': RequestStatusSchema,
}).describe("Base serializer class which doesn't implement create/update methods")

export type PatchedGrantRequestFulfillRequestSchema =
  typeof PatchedGrantRequestFulfillRequestSchema.infer

export const PatchedGroupKerberosSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type PatchedGroupKerberosSourceConnectionRequestSchema =
  typeof PatchedGroupKerberosSourceConnectionRequestSchema.infer

export const PatchedGroupLDAPSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type PatchedGroupLDAPSourceConnectionRequestSchema =
  typeof PatchedGroupLDAPSourceConnectionRequestSchema.infer

export const PatchedGroupOAuthSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type PatchedGroupOAuthSourceConnectionRequestSchema =
  typeof PatchedGroupOAuthSourceConnectionRequestSchema.infer

export const PatchedGroupPlexSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type PatchedGroupPlexSourceConnectionRequestSchema =
  typeof PatchedGroupPlexSourceConnectionRequestSchema.infer

export const PatchedGroupRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'is_superuser?': type('boolean').describe('Users added to this group will be superusers.'),
  'parents?': 'string.uuid[]',
  'users?': 'number.integer[]',
  'attributes?': type({ '[string]': 'unknown' }),
  'roles?': 'string.uuid[]',
}).describe('Group Serializer')

export type PatchedGroupRequestSchema = typeof PatchedGroupRequestSchema.infer

export const PatchedGroupSAMLSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type PatchedGroupSAMLSourceConnectionRequestSchema =
  typeof PatchedGroupSAMLSourceConnectionRequestSchema.infer

export const PatchedGroupSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type PatchedGroupSourceConnectionRequestSchema =
  typeof PatchedGroupSourceConnectionRequestSchema.infer

export const PatchedGroupTelegramSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Group Source Connection')

export type PatchedGroupTelegramSourceConnectionRequestSchema =
  typeof PatchedGroupTelegramSourceConnectionRequestSchema.infer

export const PatchedIdentificationStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user_fields?': type(UserFieldsEnumSchema)
    .array()
    .describe(
      'Fields of the user object to match against. (Hold shift to select multiple options)',
    ),
  'password_stage?': type('string.uuid | null').describe(
    'When set, shows a password field, instead of showing the password field as separate step.',
  ),
  'captcha_stage?': type('string.uuid | null').describe(
    'When set, adds functionality exactly like a Captcha stage, but baked into the Identification stage.',
  ),
  'case_insensitive_matching?': type('boolean').describe(
    'When enabled, user fields are matched regardless of their casing.',
  ),
  'show_matched_user?': type('boolean').describe(
    "When a valid username/email has been entered, and this option is enabled, the user's username and avatar will be shown. Otherwise, the text that the user entered will be shown",
  ),
  'enrollment_flow?': type('string.uuid | null').describe(
    'Optional enrollment flow, which is linked at the bottom of the page.',
  ),
  'recovery_flow?': type('string.uuid | null').describe(
    'Optional recovery flow, which is linked at the bottom of the page.',
  ),
  'passwordless_flow?': type('string.uuid | null').describe(
    'Optional passwordless flow, which is linked at the bottom of the page.',
  ),
  'sources?': type('string.uuid[]').describe('Specify which sources should be shown.'),
  'show_source_labels?': 'boolean',
  'pretend_user_exists?': type('boolean').describe(
    'When enabled, the stage will succeed and continue even when incorrect user info is entered.',
  ),
  'enable_remember_me?': type('boolean').describe(
    "Show the user the 'Remember me on this device' toggle, allowing repeat users to skip straight to entering their password.",
  ),
  'webauthn_stage?': type('string.uuid | null').describe(
    'When set, and conditional WebAuthn is available, allow the user to use their passkey as a first factor.',
  ),
}).describe('IdentificationStage Serializer')

export type PatchedIdentificationStageRequestSchema =
  typeof PatchedIdentificationStageRequestSchema.infer

export const PatchedInitialPermissionsRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'role?': 'string.uuid',
  'permissions?': 'number.integer[]',
}).describe('InitialPermissions serializer')

export type PatchedInitialPermissionsRequestSchema =
  typeof PatchedInitialPermissionsRequestSchema.infer

export const PatchedInvitationRequestSchema = type({
  'name?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'fixed_data?': type({ '[string]': 'unknown' }),
  'single_use?': type('boolean').describe(
    'When enabled, the invitation will be deleted after usage.',
  ),
  'flow?': type('string.uuid | null').describe(
    'When set, only the configured flow can use this invitation.',
  ),
}).describe('Invitation Serializer')

export type PatchedInvitationRequestSchema = typeof PatchedInvitationRequestSchema.infer

export const PatchedInvitationStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'continue_flow_without_invitation?': type('boolean').describe(
    'If this flag is set, this Stage will jump to the next Stage when no Invitation is given. By default this Stage will cancel the Flow when no invitation is given.',
  ),
}).describe('InvitationStage Serializer')

export type PatchedInvitationStageRequestSchema = typeof PatchedInvitationStageRequestSchema.infer

export const PatchedKerberosSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Kerberos PropertyMapping Serializer')

export type PatchedKerberosSourcePropertyMappingRequestSchema =
  typeof PatchedKerberosSourcePropertyMappingRequestSchema.infer

export const PatchedKerberosSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  'realm?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Kerberos realm'),
  'krb5_conf?': type('string').describe('Custom krb5.conf to use. Uses the system one by default'),
  'kadmin_type?': KadminTypeEnumSchema.describe('KAdmin server type'),
  'sync_users?': type('boolean').describe('Sync users from Kerberos into authentik'),
  'sync_users_password?': type('boolean').describe(
    'When a user changes their password, sync it back to Kerberos',
  ),
  'sync_principal?': type('string').describe('Principal to authenticate to kadmin for sync.'),
  'sync_password?': type('string').describe('Password to authenticate to kadmin for sync'),
  'sync_keytab?': type('string').describe(
    'Keytab to authenticate to kadmin for sync. Must be base64-encoded or in the form TYPE:residual',
  ),
  'sync_ccache?': type('string').describe(
    'Credentials cache to authenticate to kadmin for sync. Must be in the form TYPE:residual',
  ),
  'spnego_server_name?': type('string').describe(
    'Force the use of a specific server name for SPNEGO. Must be in the form HTTP@hostname',
  ),
  'spnego_keytab?': type('string').describe(
    'SPNEGO keytab base64-encoded or path to keytab in the form FILE:path',
  ),
  'spnego_ccache?': type('string').describe(
    'Credential cache to use for SPNEGO in form type:residual',
  ),
  'password_login_update_internal_password?': type('boolean').describe(
    'If enabled, the authentik-stored password will be updated upon login with the Kerberos password backend',
  ),
  'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
    'When to trigger sync for outgoing providers',
  ),
}).describe('Kerberos Source Serializer')

export type PatchedKerberosSourceRequestSchema = typeof PatchedKerberosSourceRequestSchema.infer

export const PatchedKubernetesServiceConnectionRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'local?': type('boolean').describe(
    'If enabled, use the local connection. Required Docker socket/Kubernetes Integration',
  ),
  'kubeconfig?': type({ '[string]': 'unknown' }).describe(
    'Paste your kubeconfig here. authentik will automatically use the currently selected context.',
  ),
  'verify_ssl?': type('boolean').describe('Verify SSL Certificates of the Kubernetes API endpoint'),
}).describe('KubernetesServiceConnection Serializer')

export type PatchedKubernetesServiceConnectionRequestSchema =
  typeof PatchedKubernetesServiceConnectionRequestSchema.infer

export const PatchedLDAPProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'invalidation_flow?': type('string.uuid').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  'base_dn?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('DN under which objects are accessible.'),
  'certificate?': 'string.uuid | null',
  'tls_server_name?': 'string',
  'uid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for uidNumbers, this number is added to the user.pk to make sure that the numbers aren't too low for POSIX users. Default is 2000 to ensure that we don't collide with local users uidNumber",
  ),
  'gid_start_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The start for gidNumbers, this number is added to a number generated from the group.pk to make sure that the numbers aren't too low for POSIX groups. Default is 4000 to ensure that we don't collide with local groups or users primary groups gidNumber",
  ),
  'search_mode?': LDAPAPIAccessModeSchema,
  'bind_mode?': LDAPAPIAccessModeSchema,
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
}).describe('LDAPProvider Serializer')

export type PatchedLDAPProviderRequestSchema = typeof PatchedLDAPProviderRequestSchema.infer

export const PatchedLDAPSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('LDAP PropertyMapping Serializer')

export type PatchedLDAPSourcePropertyMappingRequestSchema =
  typeof PatchedLDAPSourcePropertyMappingRequestSchema.infer

export const PatchedLDAPSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'server_uri?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'peer_certificate?': type('string.uuid | null').describe(
    "Optionally verify the LDAP Server's Certificate against the CA Chain in this keypair.",
  ),
  'client_certificate?': type('string.uuid | null').describe(
    "Client certificate to authenticate against the LDAP Server's Certificate.",
  ),
  'bind_cn?': 'string',
  'bind_password?': 'string',
  'service_bind_method?': ServiceBindMethodEnumSchema.describe(
    'Authentication method used for LDAP synchronization and writeback.',
  ),
  'start_tls?': 'boolean',
  'sni?': 'boolean',
  'base_dn?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'additional_user_dn?': type('string').describe('Prepended to Base DN for User-queries.'),
  'additional_group_dn?': type('string').describe('Prepended to Base DN for Group-queries.'),
  'user_object_filter?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Consider Objects matching this filter to be Users.'),
  'group_object_filter?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Consider Objects matching this filter to be Groups.'),
  'group_membership_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field which contains members of a group.'),
  'user_membership_attribute?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Attribute which matches the value of `group_membership_field`.'),
  'object_uniqueness_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field which contains a unique Identifier.'),
  'password_login_update_internal_password?': type('boolean').describe(
    'Update internal authentik password when login succeeds with LDAP',
  ),
  'sync_users?': 'boolean',
  'sync_users_password?': type('boolean').describe(
    'When a user changes their password, sync it back to LDAP. This can only be enabled on a single LDAP source.',
  ),
  'sync_groups?': 'boolean',
  'sync_parent_group?': 'string.uuid | null',
  'lookup_groups_from_user?': type('boolean').describe(
    'Lookup group membership based on a user attribute instead of a group attribute. This allows nested group resolution on systems like FreeIPA and Active Directory',
  ),
  'delete_not_found_objects?': type('boolean').describe(
    'Delete authentik users and groups which were previously supplied by this source, but are now missing from it.',
  ),
  'sync_outgoing_trigger_mode?': SyncOutgoingTriggerModeEnumSchema.describe(
    'When to trigger sync for outgoing providers',
  ),
  'sync_group_hierarchy?': type('boolean').describe(
    'Sync group parentage/hierarchy from LDAP directories.',
  ),
}).describe('LDAP Source Serializer')

export type PatchedLDAPSourceRequestSchema = typeof PatchedLDAPSourceRequestSchema.infer

export const PatchedLicenseRequestSchema = type({
  'key?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('License Serializer')

export type PatchedLicenseRequestSchema = typeof PatchedLicenseRequestSchema.infer

export const PatchedLifecycleRuleRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'content_type?': ContentTypeEnumSchema,
  'object_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'interval?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'grace_period?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'reviewer_groups?': 'string.uuid[]',
  'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
  'min_reviewers_is_per_group?': 'boolean',
  'reviewers?': 'string.uuid[]',
  'notification_transports?': type('string.uuid[]').describe(
    'Select which transports should be used to notify the reviewers. If none are selected, the notification will only be shown in the authentik UI.',
  ),
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type PatchedLifecycleRuleRequestSchema = typeof PatchedLifecycleRuleRequestSchema.infer

export const PatchedMicrosoftEntraProviderMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('MicrosoftEntraProviderMapping Serializer')

export type PatchedMicrosoftEntraProviderMappingRequestSchema =
  typeof PatchedMicrosoftEntraProviderMappingRequestSchema.infer

export const PatchedMicrosoftEntraProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  'client_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'tenant_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'exclude_users_service_account?': 'boolean',
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'user_delete_action?': OutgoingSyncDeleteActionSchema,
  'group_delete_action?': OutgoingSyncDeleteActionSchema,
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
  'sync_page_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timeout for synchronization of a single page'),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
}).describe('MicrosoftEntraProvider Serializer')

export type PatchedMicrosoftEntraProviderRequestSchema =
  typeof PatchedMicrosoftEntraProviderRequestSchema.infer

export const PatchedMicrosoftIntuneConnectorRequestSchema = type({
  'connector_uuid?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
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
}).describe('MicrosoftIntuneConnector Serializer')

export type PatchedMicrosoftIntuneConnectorRequestSchema =
  typeof PatchedMicrosoftIntuneConnectorRequestSchema.infer

export const PatchedMutualTLSStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'mode?': StageModeEnumSchema,
  'certificate_authorities?': type('string.uuid[]').describe(
    'Configure certificate authorities to validate the certificate against. This option has a higher priority than the `client_certificate` option on `Brand`.',
  ),
  'cert_attribute?': CertAttributeEnumSchema,
  'user_attribute?': UserAttributeEnumSchema,
}).describe('MutualTLSStage Serializer')

export type PatchedMutualTLSStageRequestSchema = typeof PatchedMutualTLSStageRequestSchema.infer

export const PatchedNotificationRequestSchema = type({
  'hyperlink?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  ).or('null'),
  'hyperlink_label?': 'string | null',
  'event?': EventRequestSchema,
  'seen?': 'boolean',
}).describe('Notification Serializer')

export type PatchedNotificationRequestSchema = typeof PatchedNotificationRequestSchema.infer

export const PatchedNotificationRuleRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'transports?': type('string.uuid[]').describe(
    'Select which transports should be used to notify the user. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  'severity?': SeverityEnumSchema.describe(
    'Controls which severity level the created notifications will have.',
  ),
  'destination_group?': type('string.uuid | null').describe(
    "Define which group of users this notification should be sent and shown to. If left empty, Notification won't ben sent.",
  ),
  'destination_event_user?': type('boolean').describe(
    'When enabled, notification will be sent to user the user that triggered the event.When destination_group is configured, notification is sent to both.',
  ),
}).describe('NotificationRule Serializer')

export type PatchedNotificationRuleRequestSchema = typeof PatchedNotificationRuleRequestSchema.infer

export const PatchedNotificationTransportRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'mode?': TransportModeEnumSchema,
  'webhook_url?': 'string.url',
  'webhook_ca?': type('string.uuid | null').describe(
    'When set, the selected certificate is used to validate the certificate of the webhook server.',
  ),
  'webhook_mapping_body?': type('string.uuid | null').describe(
    'Customize the body of the request. Mapping should return data that is JSON-serializable.',
  ),
  'webhook_mapping_headers?': type('string.uuid | null').describe(
    'Configure additional headers to be sent. Mapping should return a dictionary of key-value pairs',
  ),
  'email_subject_prefix?': 'string',
  'email_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'send_once?': type('boolean').describe(
    'Only send notification once, for example when sending a webhook into a chat channel.',
  ),
}).describe('NotificationTransport Serializer')

export type PatchedNotificationTransportRequestSchema =
  typeof PatchedNotificationTransportRequestSchema.infer

export const PatchedNotificationWebhookMappingRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('NotificationWebhookMapping Serializer')

export type PatchedNotificationWebhookMappingRequestSchema =
  typeof PatchedNotificationWebhookMappingRequestSchema.infer

export const PatchedOAuth2DynamicClientRegistrationRequestSchema = type({
  'provider?': 'number.integer',
  'default_application_group?': type('string').describe(
    'Group to assign to automatically created applications.',
  ),
  'override_authorization_flow?': type('string.uuid | null').describe(
    'Authorization flow applied to dynamically registered clients.',
  ),
  'override_invalidation_flow?': 'string.uuid | null',
  'override_property_mappings?': type('string.uuid[]').describe(
    'Scope mappings applied to dynamically registered clients.',
  ),
  'access_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Maximum access token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Maximum refresh token validity for registered clients (Format: hours=1;minutes=2;seconds=3).',
    ),
  'allowed_grant_types?': type(GrantTypeEnumSchema)
    .array()
    .describe('If empty, all grant types are allowed.'),
  'policy_engine_mode?': PolicyEngineModeSchema,
}).describe('Serializer for OAuth2DynamicClientRegistration')

export type PatchedOAuth2DynamicClientRegistrationRequestSchema =
  typeof PatchedOAuth2DynamicClientRegistrationRequestSchema.infer

export const PatchedOAuth2ProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'invalidation_flow?': type('string.uuid').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  'client_type?': ClientTypeEnumSchema.describe(
    'Confidential clients are capable of maintaining the confidentiality of their credentials. Public clients are incapable',
  ),
  'grant_types?': type(GrantTypeEnumSchema).array(),
  'client_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'client_secret?': type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  'access_code_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Access codes not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'access_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_threshold?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'When refreshing a token, if the refresh token is valid for less than this duration, it will be renewed. When set to seconds=0, token will always be renewed. (Format: hours=1;minutes=2;seconds=3).',
    ),
  'include_claims_in_id_token?': type('boolean').describe(
    "Include User claims from scopes in the id_token, for applications that don't access the userinfo endpoint.",
  ),
  'signing_key?': type('string.uuid | null').describe('Key used to sign the tokens.'),
  'encryption_key?': type('string.uuid | null').describe(
    'Key used to encrypt the tokens. When set, tokens will be encrypted and returned as JWEs.',
  ),
  'redirect_uris?': type(RedirectURIRequestSchema).array(),
  'logout_uri?': 'string.url',
  'logout_method?': OAuth2ProviderLogoutMethodEnumSchema.describe(
    'Backchannel logs out with server to server calls. Frontchannel uses iframes in your browser',
  ),
  'sub_mode?': SubModeEnumSchema.describe(
    'Configure what data should be used as unique User Identifier. For most cases, the default should be fine.',
  ),
  'issuer_mode?': IssuerModeEnumSchema.describe(
    'Configure how the issuer field of the ID Token should be filled.',
  ),
  'jwt_federation_sources?': 'string.uuid[]',
  'jwt_federation_providers?': 'number.integer[]',
}).describe('OAuth2Provider Serializer')

export type PatchedOAuth2ProviderRequestSchema = typeof PatchedOAuth2ProviderRequestSchema.infer

export const PatchedOAuthSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('OAuthSourcePropertyMapping Serializer')

export type PatchedOAuthSourcePropertyMappingRequestSchema =
  typeof PatchedOAuthSourcePropertyMappingRequestSchema.infer

export const PatchedOAuthSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  'provider_type?': ProviderTypeEnumSchema,
  'request_token_url?': type('string | null').describe(
    'URL used to request the initial token. This URL is only required for OAuth 1.',
  ),
  'authorization_url?': type('string | null').describe(
    'URL the user is redirect to to conest the flow.',
  ),
  'access_token_url?': type('string | null').describe('URL used by authentik to retrieve tokens.'),
  'profile_url?': type('string | null').describe('URL used by authentik to get user information.'),
  'pkce?': PKCEMethodEnumSchema,
  'consumer_key?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'consumer_secret?': 'string',
  'additional_scopes?': 'string',
  'oidc_well_known_url?': 'string',
  'oidc_jwks_url?': 'string',
  'oidc_jwks?': type({ '[string]': 'unknown' }),
  'authorization_code_auth_method?': AuthorizationCodeAuthMethodEnumSchema.describe(
    'How to perform authentication during an authorization_code token request flow',
  ),
}).describe('OAuth Source Serializer')

export type PatchedOAuthSourceRequestSchema = typeof PatchedOAuthSourceRequestSchema.infer

export const PatchedObjectAttributeRequestSchema = type({
  'object_type?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'key?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'label?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'regex?': 'string',
  'type?': ObjectAttributeTypeEnumSchema,
  'group?': 'string',
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'is_unique?': 'boolean',
  'is_required?': 'boolean',
})

export type PatchedObjectAttributeRequestSchema = typeof PatchedObjectAttributeRequestSchema.infer

export const PatchedOutpostRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?': OutpostTypeEnumSchema,
  'providers?': 'number.integer[]',
  'service_connection?': type('string.uuid | null').describe(
    'Select Service-Connection authentik should use to manage this outpost. Leave empty if authentik should not handle the deployment.',
  ),
  'config?': type({ '[string]': 'unknown' }),
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
}).describe('Outpost Serializer')

export type PatchedOutpostRequestSchema = typeof PatchedOutpostRequestSchema.infer

export const PatchedPasswordExpiryPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'days?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'deny_only?': 'boolean',
}).describe('Password Expiry Policy Serializer')

export type PatchedPasswordExpiryPolicyRequestSchema =
  typeof PatchedPasswordExpiryPolicyRequestSchema.infer

export const PatchedPasswordPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'password_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field key to check, field keys defined in Prompt stages are available.'),
  'amount_digits?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_uppercase?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_lowercase?': 'number.integer >= 0 & number.integer <= 2147483647',
  'amount_symbols?': 'number.integer >= 0 & number.integer <= 2147483647',
  'length_min?': 'number.integer >= 0 & number.integer <= 2147483647',
  'symbol_charset?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'error_message?': 'string',
  'check_static_rules?': 'boolean',
  'check_have_i_been_pwned?': 'boolean',
  'check_zxcvbn?': 'boolean',
  'hibp_allowed_count?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'How many times the password hash is allowed to be on haveibeenpwned',
  ),
  'zxcvbn_score_threshold?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'If the zxcvbn score is equal or less than this value, the policy will fail.',
  ),
}).describe('Password Policy Serializer')

export type PatchedPasswordPolicyRequestSchema = typeof PatchedPasswordPolicyRequestSchema.infer

export const PatchedPasswordStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'backends?': type(BackendsEnumSchema)
    .array()
    .describe('Selection of backends to test the password against.'),
  'configure_flow?': type('string.uuid | null').describe(
    'Flow used by an authenticated user to configure this Stage. If empty, user will not be able to configure this stage.',
  ),
  'failed_attempts_before_cancel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "How many attempts a user has before the flow is canceled. This only cancels the flow, it does not lock the user's password.",
  ),
  'failed_attempts_before_lockout?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    "How many consecutive failed attempts lock the user's password until an administrator unlocks it. Set to 0 to never lock.",
  ),
  'last_attempt_warning_message?': type('string').describe(
    'Warning shown when the user has one password attempt remaining. Leave blank to show no warning.',
  ),
  'lockout_message?': type('string').describe(
    "Message shown when the user's password has been locked. Leave blank to show a generic authentication error.",
  ),
  'allow_show_password?': type('boolean').describe(
    "When enabled, provides a 'show password' button with the password input field.",
  ),
}).describe('PasswordStage Serializer')

export type PatchedPasswordStageRequestSchema = typeof PatchedPasswordStageRequestSchema.infer

export const PatchedPermissionAssignRequestSchema = type({
  'permissions?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'model?': ModelEnumSchema,
  'object_pk?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Request to assign a new permission')

export type PatchedPermissionAssignRequestSchema = typeof PatchedPermissionAssignRequestSchema.infer

export const PatchedPermissionCheckRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'endpoints?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
})

export type PatchedPermissionCheckRequestSchema = typeof PatchedPermissionCheckRequestSchema.infer

export const PatchedPlexSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('PlexSourcePropertyMapping Serializer')

export type PatchedPlexSourcePropertyMappingRequestSchema =
  typeof PatchedPlexSourcePropertyMappingRequestSchema.infer

export const PatchedPlexSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  'client_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client identifier used to talk to Plex.'),
  'allowed_servers?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe(
      'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
    ),
  'allow_friends?': type('boolean').describe(
    "Allow friends to authenticate, even if you don't share a server.",
  ),
  'plex_token?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Plex token used to check friends'),
}).describe('Plex Source Serializer')

export type PatchedPlexSourceRequestSchema = typeof PatchedPlexSourceRequestSchema.infer

export const PatchedPolicyBindingRequestSchema = type({
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  'target?': 'string.uuid',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
}).describe('PolicyBinding Serializer')

export type PatchedPolicyBindingRequestSchema = typeof PatchedPolicyBindingRequestSchema.infer

export const PatchedPromptRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'field_key?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name of the form field, also used to store the value'),
  'label?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?': PromptTypeEnumSchema,
  'required?': 'boolean',
  'placeholder?': type('string').describe(
    'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
  ),
  'initial_value?': type('string').describe(
    'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
  ),
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sub_text?': 'string',
  'placeholder_expression?': 'boolean',
  'initial_value_expression?': 'boolean',
}).describe('Prompt Serializer')

export type PatchedPromptRequestSchema = typeof PatchedPromptRequestSchema.infer

export const PatchedPromptStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'fields?': 'string.uuid[]',
  'validation_policies?': 'string.uuid[]',
}).describe('PromptStage Serializer')

export type PatchedPromptStageRequestSchema = typeof PatchedPromptStageRequestSchema.infer

export const PatchedProxyProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'invalidation_flow?': type('string.uuid').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  'internal_host?': 'string.url',
  'external_host?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'internal_host_ssl_validation?': type('boolean').describe(
    'Validate SSL Certificates of upstream servers',
  ),
  'certificate?': 'string.uuid | null',
  'skip_path_regex?': type('string').describe(
    'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
  ),
  'basic_auth_enabled?': type('boolean').describe(
    'Set a custom HTTP-Basic Authentication header based on values from authentik.',
  ),
  'basic_auth_password_attribute?': type('string').describe(
    'User/Group Attribute used for the password part of the HTTP-Basic Header.',
  ),
  'basic_auth_user_attribute?': type('string').describe(
    "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
  ),
  'mode?': ProxyModeSchema.describe(
    'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
  ),
  'intercept_header_auth?': type('boolean').describe(
    'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
  ),
  'cookie_domain?': 'string',
  'jwt_federation_sources?': 'string.uuid[]',
  'jwt_federation_providers?': 'number.integer[]',
  'access_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
}).describe('ProxyProvider Serializer')

export type PatchedProxyProviderRequestSchema = typeof PatchedProxyProviderRequestSchema.infer

export const PatchedRACPropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': 'string',
  'static_settings?': type({ '[string]': 'unknown' }),
}).describe('RACPropertyMapping Serializer')

export type PatchedRACPropertyMappingRequestSchema =
  typeof PatchedRACPropertyMappingRequestSchema.infer

export const PatchedRACProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'property_mappings?': 'string.uuid[]',
  'settings?': type({ '[string]': 'unknown' }),
  'access_group?': type('string.uuid | null').describe(
    'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
  ),
  'maximum_connections?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
  ),
  'auth_mode?': RACProviderAuthModeEnumSchema,
  'connection_expiry?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'delete_token_on_disconnect?': type('boolean').describe(
    'When set to true, connection tokens will be deleted upon disconnect.',
  ),
}).describe('RACProvider Serializer')

export type PatchedRACProviderRequestSchema = typeof PatchedRACProviderRequestSchema.infer

export const PatchedRadiusProviderPropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('RadiusProviderPropertyMapping Serializer')

export type PatchedRadiusProviderPropertyMappingRequestSchema =
  typeof PatchedRadiusProviderPropertyMappingRequestSchema.infer

export const PatchedRadiusProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'invalidation_flow?': type('string.uuid').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  'client_networks?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
    ),
  'shared_secret?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Shared secret between clients and server to hash packets.'),
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
  'certificate?': 'string.uuid | null',
}).describe('RadiusProvider Serializer')

export type PatchedRadiusProviderRequestSchema = typeof PatchedRadiusProviderRequestSchema.infer

export const PatchedRedirectStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'keep_context?': 'boolean',
  'mode?': RedirectStageModeEnumSchema,
  'target_static?': 'string',
  'target_flow?': 'string.uuid | null',
}).describe('RedirectStage Serializer')

export type PatchedRedirectStageRequestSchema = typeof PatchedRedirectStageRequestSchema.infer

export const PatchedReputationPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'check_ip?': 'boolean',
  'check_username?': 'boolean',
  'threshold?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe('Reputation Policy Serializer')

export type PatchedReputationPolicyRequestSchema = typeof PatchedReputationPolicyRequestSchema.infer

export const PatchedRequestRuleBindingRequestSchema = type({
  'uuid?': 'string.uuid',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'rule?': 'string.uuid',
  'target?': 'string.uuid',
  'expiry_pending?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
    ),
  'expiry_granted_max?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The maximum duration a grant approved against this binding can last.'),
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type PatchedRequestRuleBindingRequestSchema =
  typeof PatchedRequestRuleBindingRequestSchema.infer

export const PatchedRequestRuleChildBindingRequestSchema = type({
  'uuid?': 'string.uuid',
  'binding?': 'string.uuid',
  'target?': 'string.uuid',
})

export type PatchedRequestRuleChildBindingRequestSchema =
  typeof PatchedRequestRuleChildBindingRequestSchema.infer

export const PatchedRequestRuleRequestSchema = type({
  'uuid?': 'string.uuid',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'notification_transports?': 'string.uuid[]',
  'notification_mode?': NotificationModeEnumSchema,
  'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
  'min_reviewers_is_per_group?': 'boolean',
  'request_flow?': 'string.uuid | null',
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type PatchedRequestRuleRequestSchema = typeof PatchedRequestRuleRequestSchema.infer

export const PatchedRoleRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Role serializer')

export type PatchedRoleRequestSchema = typeof PatchedRoleRequestSchema.infer

export const PatchedSAMLPropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'saml_name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'friendly_name?': 'string | null',
}).describe('SAMLPropertyMapping Serializer')

export type PatchedSAMLPropertyMappingRequestSchema =
  typeof PatchedSAMLPropertyMappingRequestSchema.infer

export const PatchedSAMLProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'invalidation_flow?': type('string.uuid').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  'acs_url?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'sls_url?': type('string.url').describe(
    'Single Logout Service URL where the logout response should be sent.',
  ),
  'audience?': type('string').describe(
    'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
  ),
  'issuer_override?': type('string').describe(
    'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
  ),
  'assertion_valid_not_before?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
    ),
  'assertion_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'session_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'name_id_mapping?': type('string.uuid | null').describe(
    'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
  ),
  'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
    'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Service Provider.',
  ),
  'verification_kp?': type('string.uuid | null').describe(
    "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
    'Block cipher used to encrypt the assertion.',
  ),
  'sign_assertion?': 'boolean',
  'sign_response?': 'boolean',
  'sign_logout_request?': 'boolean',
  'sign_logout_response?': 'boolean',
  'ignore_force_authn?': type('boolean').describe(
    'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
  ),
  'sp_binding?': SAMLBindingsEnumSchema.describe(
    'This determines how authentik sends the response back to the Service Provider.',
  ),
  'sls_binding?': SAMLBindingsEnumSchema.describe(
    'This determines how authentik sends the logout response back to the Service Provider.',
  ),
  'logout_method?': SAMLLogoutMethodsSchema.describe(
    'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
  ),
  'default_relay_state?': type('string').describe(
    'Default relay_state value for IDP-initiated logins',
  ),
  'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
  'jwt_federation_providers?': type('number.integer[]').describe(
    'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
  ),
}).describe('SAMLProvider Serializer')

export type PatchedSAMLProviderRequestSchema = typeof PatchedSAMLProviderRequestSchema.infer

export const PatchedSAMLSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('SAMLSourcePropertyMapping Serializer')

export type PatchedSAMLSourcePropertyMappingRequestSchema =
  typeof PatchedSAMLSourcePropertyMappingRequestSchema.infer

export const PatchedSAMLSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  'pre_authentication_flow?': type('string.uuid').describe('Flow used before authentication.'),
  'issuer_override?': type('string').describe(
    'Also known as Entity ID. Defaults to the Metadata URL.',
  ),
  'sso_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('URL that the initial Login request is sent to.'),
  'slo_url?': type('string.url | null').describe(
    'Optional URL if your IDP supports Single-Logout.',
  ),
  'allow_idp_initiated?': type('boolean').describe(
    'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
  ),
  'force_authn?': type('boolean').describe(
    'When enabled, the IdP will re-authenticate the user even if a session exists.',
  ),
  'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
    'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
  ),
  'binding_type?': BindingTypeEnumSchema,
  'verification_kp?': type('string.uuid | null').describe(
    "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
  ),
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Identity Provider.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'temporary_user_delete_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
    ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'signed_assertion?': 'boolean',
  'signed_response?': 'boolean',
}).describe('SAMLSource Serializer')

export type PatchedSAMLSourceRequestSchema = typeof PatchedSAMLSourceRequestSchema.infer

export const PatchedSCIMMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('SCIMMapping Serializer')

export type PatchedSCIMMappingRequestSchema = typeof PatchedSCIMMappingRequestSchema.infer

export const PatchedSCIMProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  'url?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base URL to SCIM requests, usually ends in /v2'),
  'verify_certificates?': 'boolean',
  'token?': type('string').describe('Authentication token'),
  'auth_mode?': SCIMAuthenticationModeEnumSchema,
  'auth_basic_user?': type('string').describe('Username used for Basic authentication'),
  'auth_basic_password?': type('string').describe('Password used for Basic authentication'),
  'auth_oauth?': type('string.uuid | null').describe('OAuth Source used for authentication'),
  'auth_oauth_params?': type({ '[string]': 'unknown' }).describe(
    'Additional OAuth parameters, such as grant_type',
  ),
  'compatibility_mode?': CompatibilityModeEnumSchema.describe(
    'Alter authentik behavior for vendor-specific SCIM implementations.',
  ),
  'service_provider_config_cache_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.'),
  'exclude_users_service_account?': 'boolean',
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'sync_page_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timeout for synchronization of a single page'),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
}).describe('SCIMProvider Serializer')

export type PatchedSCIMProviderRequestSchema = typeof PatchedSCIMProviderRequestSchema.infer

export const PatchedSCIMSourceGroupRequestSchema = type({
  'id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'external_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'group?': 'string.uuid',
  'source?': 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
}).describe('SCIMSourceGroup Serializer')

export type PatchedSCIMSourceGroupRequestSchema = typeof PatchedSCIMSourceGroupRequestSchema.infer

export const PatchedSCIMSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('SCIMSourcePropertyMapping Serializer')

export type PatchedSCIMSourcePropertyMappingRequestSchema =
  typeof PatchedSCIMSourcePropertyMappingRequestSchema.infer

export const PatchedSCIMSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('SCIMSource Serializer')

export type PatchedSCIMSourceRequestSchema = typeof PatchedSCIMSourceRequestSchema.infer

export const PatchedSCIMSourceUserRequestSchema = type({
  'id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'external_id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user?': 'number.integer',
  'source?': 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
}).describe('SCIMSourceUser Serializer')

export type PatchedSCIMSourceUserRequestSchema = typeof PatchedSCIMSourceUserRequestSchema.infer

export const PatchedSMSDeviceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
}).describe('Serializer for sms authenticator devices')

export type PatchedSMSDeviceRequestSchema = typeof PatchedSMSDeviceRequestSchema.infer

export const PatchedSSFProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'signing_key?': type('string.uuid').describe('Key used to sign the SSF Events.'),
  'oidc_auth_providers?': 'number.integer[]',
  'event_retention?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'push_verify_certificates?': 'boolean',
}).describe('SSFProvider Serializer')

export type PatchedSSFProviderRequestSchema = typeof PatchedSSFProviderRequestSchema.infer

export const PatchedScheduleRequestSchema = type({
  'rel_obj_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  'crontab?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('When to schedule tasks'),
  'paused?': type('boolean').describe('Pause this schedule'),
})

export type PatchedScheduleRequestSchema = typeof PatchedScheduleRequestSchema.infer

export const PatchedScopeMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'scope_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Scope name requested by the client'),
  'description?': type('string').describe(
    "Description shown to the user when consenting. If left empty, the user won't be informed.",
  ),
}).describe('ScopeMapping Serializer')

export type PatchedScopeMappingRequestSchema = typeof PatchedScopeMappingRequestSchema.infer

export const PatchedSettingsRequestSchema = type({
  'avatars?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Configure how authentik should show avatars for users.'),
  'base_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
    ),
  'default_user_change_name?': type('boolean').describe(
    'Enable the ability for users to change their name.',
  ),
  'default_user_change_email?': type('boolean').describe(
    'Enable the ability for users to change their email address.',
  ),
  'default_user_change_username?': type('boolean').describe(
    'Enable the ability for users to change their username.',
  ),
  'event_retention?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
    ),
  'reputation_lower_limit?': type('number.integer >= -2147483648 & number.integer <= 0').describe(
    'Reputation cannot decrease lower than this value. Zero or negative.',
  ),
  'reputation_upper_limit?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Reputation cannot increase higher than this value. Zero or positive.',
  ),
  'footer_links?': 'unknown',
  'gdpr_compliance?': type('boolean').describe(
    "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
  ),
  'impersonation?': type('boolean').describe('Globally enable/disable impersonation.'),
  'impersonation_require_reason?': type('boolean').describe(
    'Require administrators to provide a reason for impersonating a user.',
  ),
  'default_token_duration?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Default token duration'),
  'default_token_length?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Default token length',
  ),
  'pagination_default_page_size?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe('Default page size for API responses, if no size was requested.'),
  'pagination_max_page_size?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Maximum page size',
  ),
  'flags?': type({
    core_default_app_access: type('boolean').describe(
      'Applications with no policies bound can be accessed by any user.',
    ),
    enterprise_audit_include_expanded_diff: type('boolean').describe(
      'Include additional information in audit logs, may incur a performance penalty.',
    ),
    flows_continuous_login: type('boolean').describe(
      'Upon successful authentication, re-start authentication in other open tabs.',
    ),
    rbac_custom_permissions: type('boolean').describe(
      'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
    ),
  }),
}).describe('Settings Serializer')

export type PatchedSettingsRequestSchema = typeof PatchedSettingsRequestSchema.infer

export const PatchedSourceStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'source?': 'string.uuid',
  'resume_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'resume_on_match_failures?': type(ResumeOnMatchFailuresEnumSchema)
    .array()
    .describe('Source matching failure reasons for which the flow should resume.'),
}).describe('SourceStage Serializer')

export type PatchedSourceStageRequestSchema = typeof PatchedSourceStageRequestSchema.infer

export const PatchedStaticDeviceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
}).describe('Serializer for static authenticator devices')

export type PatchedStaticDeviceRequestSchema = typeof PatchedStaticDeviceRequestSchema.infer

export const PatchedTOTPDeviceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
}).describe('Serializer for totp authenticator devices')

export type PatchedTOTPDeviceRequestSchema = typeof PatchedTOTPDeviceRequestSchema.infer

export const PatchedTelegramSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('TelegramSourcePropertyMapping Serializer')

export type PatchedTelegramSourcePropertyMappingRequestSchema =
  typeof PatchedTelegramSourcePropertyMappingRequestSchema.infer

export const PatchedTelegramSourceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  'slug?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'bot_username?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Telegram bot username'),
  'bot_token?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Telegram bot token'),
  'request_message_access?': type('boolean').describe(
    'Request access to send messages from your bot.',
  ),
  'pre_authentication_flow?': type('string.uuid').describe('Flow used before authentication.'),
}).describe('Source Serializer')

export type PatchedTelegramSourceRequestSchema = typeof PatchedTelegramSourceRequestSchema.infer

export const PatchedTokenRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  'identifier?': type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'intent?': IntentEnumSchema,
  'user?': 'number.integer',
  'description?': 'string',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'expiring?': 'boolean',
}).describe('Token Serializer')

export type PatchedTokenRequestSchema = typeof PatchedTokenRequestSchema.infer

export const PatchedUniquePasswordPolicyRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'password_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field key to check, field keys defined in Prompt stages are available.'),
  'num_historical_passwords?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Number of passwords to check against.',
  ),
}).describe('Password Uniqueness Policy Serializer')

export type PatchedUniquePasswordPolicyRequestSchema =
  typeof PatchedUniquePasswordPolicyRequestSchema.infer

export const PatchedUserDeleteStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('UserDeleteStage Serializer')

export type PatchedUserDeleteStageRequestSchema = typeof PatchedUserDeleteStageRequestSchema.infer

export const PatchedUserExpirationRuleRequestSchema = type({
  'pk?': 'string.uuid',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'activity_basis?': ActivityBasisEnumSchema.describe(
    'Measure inactivity from the last login or successful user activity.',
  ),
  'group?': type('string.uuid | null').describe(
    'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
  ),
  'user_types?': type(UserTypeEnumSchema)
    .array()
    .describe('Only expire users of these types. Service accounts are excluded by default.'),
  'inactivity_duration?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('How long a user may be inactive before they are expired.'),
  'action?': OffboardingActionEnumSchema,
  'revoke_sessions?': 'boolean',
  'revoke_tokens?': 'boolean',
  'warn_before?': type('string | null').describe(
    'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
  ),
  'notification_transports?': type('string.uuid[]').describe(
    'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  'exclude_superusers?': type('boolean').describe('Never expire members of a superuser group.'),
  'policy_engine_mode?': PolicyEngineModeSchema,
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type PatchedUserExpirationRuleRequestSchema =
  typeof PatchedUserExpirationRuleRequestSchema.infer

export const PatchedUserKerberosSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('User source connection')

export type PatchedUserKerberosSourceConnectionRequestSchema =
  typeof PatchedUserKerberosSourceConnectionRequestSchema.infer

export const PatchedUserLDAPSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('User source connection')

export type PatchedUserLDAPSourceConnectionRequestSchema =
  typeof PatchedUserLDAPSourceConnectionRequestSchema.infer

export const PatchedUserLoginStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'session_duration?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'terminate_other_sessions?': type('boolean').describe(
    'Terminate all other sessions of the user logging in.',
  ),
  'remember_me_offset?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'network_binding?': NetworkBindingEnumSchema.describe(
    'Bind sessions created by this stage to the configured network',
  ),
  'geoip_binding?': GeoipBindingEnumSchema.describe(
    'Bind sessions created by this stage to the configured GeoIP location',
  ),
  'remember_device?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
}).describe('UserLoginStage Serializer')

export type PatchedUserLoginStageRequestSchema = typeof PatchedUserLoginStageRequestSchema.infer

export const PatchedUserLogoutStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('UserLogoutStage Serializer')

export type PatchedUserLogoutStageRequestSchema = typeof PatchedUserLogoutStageRequestSchema.infer

export const PatchedUserOAuthSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'access_token?': 'string | null',
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('User source connection')

export type PatchedUserOAuthSourceConnectionRequestSchema =
  typeof PatchedUserOAuthSourceConnectionRequestSchema.infer

export const PatchedUserPlexSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'plex_token?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('User source connection')

export type PatchedUserPlexSourceConnectionRequestSchema =
  typeof PatchedUserPlexSourceConnectionRequestSchema.infer

export const PatchedUserRequestSchema = type({
  'username?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  'name?': type('string').describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'groups?': 'string.uuid[]',
  'roles?': 'string.uuid[]',
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
  'path?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?': UserTypeEnumSchema,
}).describe('User Serializer')

export type PatchedUserRequestSchema = typeof PatchedUserRequestSchema.infer

export const PatchedUserSAMLSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('User source connection')

export type PatchedUserSAMLSourceConnectionRequestSchema =
  typeof PatchedUserSAMLSourceConnectionRequestSchema.infer

export const PatchedUserSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('User source connection')

export type PatchedUserSourceConnectionRequestSchema =
  typeof PatchedUserSourceConnectionRequestSchema.infer

export const PatchedUserTelegramSourceConnectionRequestSchema = type({
  'source?': 'string.uuid',
  'identifier?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('User source connection')

export type PatchedUserTelegramSourceConnectionRequestSchema =
  typeof PatchedUserTelegramSourceConnectionRequestSchema.infer

export const PatchedUserWriteStageRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user_creation_mode?': UserCreationModeEnumSchema,
  'create_users_as_inactive?': type('boolean').describe(
    'When set, newly created users are inactive and cannot login.',
  ),
  'create_users_group?': type('string.uuid | null').describe(
    'Optionally add newly created users to this group.',
  ),
  'user_type?': UserTypeEnumSchema,
  'user_path_template?': 'string',
}).describe('UserWriteStage Serializer')

export type PatchedUserWriteStageRequestSchema = typeof PatchedUserWriteStageRequestSchema.infer

export const PatchedWSFederationProviderRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  'authorization_flow?': type('string.uuid').describe('Flow used when authorizing this provider.'),
  'invalidation_flow?': type('string.uuid').describe(
    'Flow used ending the session from a provider.',
  ),
  'property_mappings?': 'string.uuid[]',
  'reply_url?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'wtrealm?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'assertion_valid_not_before?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
    ),
  'assertion_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'session_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'name_id_mapping?': type('string.uuid | null').describe(
    'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
  ),
  'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
    'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
  ),
  'saml_version?': WSFedSAMLVersionEnumSchema.describe(
    'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Service Provider.',
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
    'Block cipher used to encrypt the assertion.',
  ),
  'sign_assertion?': 'boolean',
  'sign_logout_request?': 'boolean',
  'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
}).describe('WSFederationProvider Serializer')

export type PatchedWSFederationProviderRequestSchema =
  typeof PatchedWSFederationProviderRequestSchema.infer

export const PatchedWebAuthnDeviceRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
}).describe('Serializer for WebAuthn authenticator devices')

export type PatchedWebAuthnDeviceRequestSchema = typeof PatchedWebAuthnDeviceRequestSchema.infer

export const PermissionAssignRequestSchema = type({
  permissions: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
  'model?': ModelEnumSchema,
  'object_pk?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Request to assign a new permission')

export type PermissionAssignRequestSchema = typeof PermissionAssignRequestSchema.infer

export const PermissionAssignResultSchema = type({ id: 'string' }).describe(
  'Result from assigning permissions to a user/role',
)

export type PermissionAssignResultSchema = typeof PermissionAssignResultSchema.infer

export const PermissionCheckRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  endpoints: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).array(),
})

export type PermissionCheckRequestSchema = typeof PermissionCheckRequestSchema.infer

export const PlexSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('PlexSourcePropertyMapping Serializer')

export type PlexSourcePropertyMappingRequestSchema =
  typeof PlexSourcePropertyMappingRequestSchema.infer

export const PlexSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  'client_id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Client identifier used to talk to Plex.'),
  'allowed_servers?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe(
      'Which servers a user has to be a member of to be granted access. Empty list allows every server.',
    ),
  'allow_friends?': type('boolean').describe(
    "Allow friends to authenticate, even if you don't share a server.",
  ),
  plex_token: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Plex token used to check friends'),
}).describe('Plex Source Serializer')

export type PlexSourceRequestSchema = typeof PlexSourceRequestSchema.infer

export const PlexTokenRedeemRequestSchema = type({
  plex_token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Serializer to redeem a plex token')

export type PlexTokenRedeemRequestSchema = typeof PlexTokenRedeemRequestSchema.infer

export const PolicyBindingRequestSchema = type({
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  target: 'string.uuid',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
}).describe('PolicyBinding Serializer')

export type PolicyBindingRequestSchema = typeof PolicyBindingRequestSchema.infer

export const PolicyTestRequestSchema = type({
  user: 'number.integer',
  'context?': type({ '[string]': 'unknown' }),
}).describe('Test policy execution for a user with context')

export type PolicyTestRequestSchema = typeof PolicyTestRequestSchema.infer

export const PromptRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  field_key: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name of the form field, also used to store the value'),
  label: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  type: PromptTypeEnumSchema,
  'required?': 'boolean',
  'placeholder?': type('string').describe(
    'Optionally provide a short hint that describes the expected input value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple choices.',
  ),
  'initial_value?': type('string').describe(
    'Optionally pre-fill the input with an initial value. When creating a fixed choice field, enable interpreting as expression and return a list to return multiple default choices.',
  ),
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sub_text?': 'string',
  'placeholder_expression?': 'boolean',
  'initial_value_expression?': 'boolean',
}).describe('Prompt Serializer')

export type PromptRequestSchema = typeof PromptRequestSchema.infer

export const PromptStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  fields: 'string.uuid[]',
  'validation_policies?': 'string.uuid[]',
}).describe('PromptStage Serializer')

export type PromptStageRequestSchema = typeof PromptStageRequestSchema.infer

export const PropertyMappingPreviewSchema = type({
  preview: type({ '[string]': 'unknown' }),
}).describe(
  'Preview how the current user is mapped via the property mappings selected in a provider',
)

export type PropertyMappingPreviewSchema = typeof PropertyMappingPreviewSchema.infer

export const PropertyMappingTestRequestSchema = type({
  'user?': 'number.integer | null',
  'context?': type({ '[string]': 'unknown' }),
  'group?': 'string.uuid | null',
}).describe('Test property mapping execution for a user/group with context')

export type PropertyMappingTestRequestSchema = typeof PropertyMappingTestRequestSchema.infer

export const PropertyMappingTestResultSchema = type({
  result: 'string',
  successful: 'boolean',
}).describe('Result of a Property-mapping test')

export type PropertyMappingTestResultSchema = typeof PropertyMappingTestResultSchema.infer

export const ProviderModelEnumSchema = type(
  "'authentik_providers_google_workspace.googleworkspaceprovider' | 'authentik_providers_ldap.ldapprovider' | 'authentik_providers_microsoft_entra.microsoftentraprovider' | 'authentik_providers_oauth2.oauth2provider' | 'authentik_providers_proxy.proxyprovider' | 'authentik_providers_rac.racprovider' | 'authentik_providers_radius.radiusprovider' | 'authentik_providers_saml.samlprovider' | 'authentik_providers_scim.scimprovider' | 'authentik_providers_ssf.ssfprovider' | 'authentik_providers_ws_federation.wsfederationprovider'",
)

export type ProviderModelEnumSchema = typeof ProviderModelEnumSchema.infer

export const ProxyProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  'internal_host?': 'string.url',
  external_host: type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'internal_host_ssl_validation?': type('boolean').describe(
    'Validate SSL Certificates of upstream servers',
  ),
  'certificate?': 'string.uuid | null',
  'skip_path_regex?': type('string').describe(
    'Regular expressions for which authentication is not required. Each new line is interpreted as a new Regular Expression.',
  ),
  'basic_auth_enabled?': type('boolean').describe(
    'Set a custom HTTP-Basic Authentication header based on values from authentik.',
  ),
  'basic_auth_password_attribute?': type('string').describe(
    'User/Group Attribute used for the password part of the HTTP-Basic Header.',
  ),
  'basic_auth_user_attribute?': type('string').describe(
    "User/Group Attribute used for the user part of the HTTP-Basic Header. If not set, the user's Email address is used.",
  ),
  'mode?': ProxyModeSchema.describe(
    'Enable support for forwardAuth in traefik and nginx auth_request. Exclusive with internal_host.',
  ),
  'intercept_header_auth?': type('boolean').describe(
    'When enabled, this provider will intercept the authorization header and authenticate requests based on its value.',
  ),
  'cookie_domain?': 'string',
  'jwt_federation_sources?': 'string.uuid[]',
  'jwt_federation_providers?': 'number.integer[]',
  'access_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'refresh_token_validity?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Tokens not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
}).describe('ProxyProvider Serializer')

export type ProxyProviderRequestSchema = typeof ProxyProviderRequestSchema.infer

export const RACPropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'expression?': 'string',
  static_settings: type({ '[string]': 'unknown' }),
}).describe('RACPropertyMapping Serializer')

export type RACPropertyMappingRequestSchema = typeof RACPropertyMappingRequestSchema.infer

export const RACProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  'property_mappings?': 'string.uuid[]',
  'settings?': type({ '[string]': 'unknown' }),
  'access_group?': type('string.uuid | null').describe(
    'Only devices in this access group can be accessed through this provider. When left empty, every device the user has access to can be accessed.',
  ),
  'maximum_connections?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Maximum concurrent connections to a single device. Can be set to -1 to disable the limit.',
  ),
  'auth_mode?': RACProviderAuthModeEnumSchema,
  'connection_expiry?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'delete_token_on_disconnect?': type('boolean').describe(
    'When set to true, connection tokens will be deleted upon disconnect.',
  ),
}).describe('RACProvider Serializer')

export type RACProviderRequestSchema = typeof RACProviderRequestSchema.infer

export const RadiusCheckAccessSchema = type({
  'attributes?': 'string',
  access: PolicyTestResultSchema,
}).describe("Base serializer class which doesn't implement create/update methods")

export type RadiusCheckAccessSchema = typeof RadiusCheckAccessSchema.infer

export const RadiusProviderPropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('RadiusProviderPropertyMapping Serializer')

export type RadiusProviderPropertyMappingRequestSchema =
  typeof RadiusProviderPropertyMappingRequestSchema.infer

export const RadiusProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  'client_networks?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'List of CIDRs (comma-separated) that clients can connect from. A more specific CIDR will match before a looser one. Clients connecting from a non-specified CIDR will be dropped.',
    ),
  'shared_secret?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Shared secret between clients and server to hash packets.'),
  'mfa_support?': type('boolean').describe(
    'When enabled, code-based multi-factor authentication can be used by appending a semicolon and the TOTP code to the password. This should only be enabled if all users that will bind to this provider have a TOTP device configured, as otherwise a password may incorrectly be rejected if it contains a semicolon.',
  ),
  'certificate?': 'string.uuid | null',
}).describe('RadiusProvider Serializer')

export type RadiusProviderRequestSchema = typeof RadiusProviderRequestSchema.infer

export const RedirectStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'keep_context?': 'boolean',
  mode: RedirectStageModeEnumSchema,
  'target_static?': 'string',
  'target_flow?': 'string.uuid | null',
}).describe('RedirectStage Serializer')

export type RedirectStageRequestSchema = typeof RedirectStageRequestSchema.infer

export const ReputationPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'check_ip?': 'boolean',
  'check_username?': 'boolean',
  'threshold?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).describe('Reputation Policy Serializer')

export type ReputationPolicyRequestSchema = typeof ReputationPolicyRequestSchema.infer

export const RequestRuleBindingRequestSchema = type({
  'uuid?': 'string.uuid',
  'policy_engine_mode?': PolicyEngineModeSchema,
  rule: 'string.uuid',
  target: 'string.uuid',
  'expiry_pending?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
    ),
  'expiry_granted_max?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The maximum duration a grant approved against this binding can last.'),
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type RequestRuleBindingRequestSchema = typeof RequestRuleBindingRequestSchema.infer

export const RequestRuleChildBindingRequestSchema = type({
  'uuid?': 'string.uuid',
  binding: 'string.uuid',
  target: 'string.uuid',
})

export type RequestRuleChildBindingRequestSchema = typeof RequestRuleChildBindingRequestSchema.infer

export const RequestRuleRequestSchema = type({
  'uuid?': 'string.uuid',
  'policy_engine_mode?': PolicyEngineModeSchema,
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'notification_transports?': 'string.uuid[]',
  'notification_mode?': NotificationModeEnumSchema,
  'min_reviewers?': 'number.integer >= 0 & number.integer <= 32767',
  'min_reviewers_is_per_group?': 'boolean',
  'request_flow?': 'string.uuid | null',
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type RequestRuleRequestSchema = typeof RequestRuleRequestSchema.infer

export const ReviewRequestSchema = type({
  iteration: 'string.uuid',
  'note?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type ReviewRequestSchema = typeof ReviewRequestSchema.infer

export const RoleRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Role serializer')

export type RoleRequestSchema = typeof RoleRequestSchema.infer

export const SAMLMetadataSchema = type({
  metadata: 'string',
  'download_url?': 'string | null',
}).describe('SAML Provider Metadata serializer')

export type SAMLMetadataSchema = typeof SAMLMetadataSchema.infer

export const SAMLPropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  saml_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'friendly_name?': 'string | null',
}).describe('SAMLPropertyMapping Serializer')

export type SAMLPropertyMappingRequestSchema = typeof SAMLPropertyMappingRequestSchema.infer

export const SAMLProviderImportRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  authorization_flow: 'string.uuid',
  invalidation_flow: 'string.uuid',
  file: 'File',
}).describe('Import saml provider from XML Metadata')

export type SAMLProviderImportRequestSchema = typeof SAMLProviderImportRequestSchema.infer

export const SAMLProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  acs_url: type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'sls_url?': type('string.url').describe(
    'Single Logout Service URL where the logout response should be sent.',
  ),
  'audience?': type('string').describe(
    'Value of the audience restriction field of the assertion. When left empty, no audience restriction will be added.',
  ),
  'issuer_override?': type('string').describe(
    'Also known as EntityID. Providing a value overrides the default issuer generated by authentik.',
  ),
  'assertion_valid_not_before?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
    ),
  'assertion_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'session_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'name_id_mapping?': type('string.uuid | null').describe(
    'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
  ),
  'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
    'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Service Provider.',
  ),
  'verification_kp?': type('string.uuid | null').describe(
    "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
    'Block cipher used to encrypt the assertion.',
  ),
  'sign_assertion?': 'boolean',
  'sign_response?': 'boolean',
  'sign_logout_request?': 'boolean',
  'sign_logout_response?': 'boolean',
  'ignore_force_authn?': type('boolean').describe(
    'When enabled, the ForceAuthn attribute set by the Service Provider on an AuthnRequest is ignored and an existing session is used. When disabled, ForceAuthn requires the user to re-authenticate.',
  ),
  'sp_binding?': SAMLBindingsEnumSchema.describe(
    'This determines how authentik sends the response back to the Service Provider.',
  ),
  'sls_binding?': SAMLBindingsEnumSchema.describe(
    'This determines how authentik sends the logout response back to the Service Provider.',
  ),
  'logout_method?': SAMLLogoutMethodsSchema.describe(
    'Method to use for logout. Front-channel iframe loads all logout URLs simultaneously in hidden iframes. Front-channel native uses your active browser tab to send post requests and redirect to providers. Back-channel sends logout requests directly from the server without user interaction (requires POST SLS binding).',
  ),
  'default_relay_state?': type('string').describe(
    'Default relay_state value for IDP-initiated logins',
  ),
  'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
  'jwt_federation_providers?': type('number.integer[]').describe(
    'OAuth2 providers which can exchange their JWTs for a SAML Response of this provider via token exchange.',
  ),
}).describe('SAMLProvider Serializer')

export type SAMLProviderRequestSchema = typeof SAMLProviderRequestSchema.infer

export const SAMLSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('SAMLSourcePropertyMapping Serializer')

export type SAMLSourcePropertyMappingRequestSchema =
  typeof SAMLSourcePropertyMappingRequestSchema.infer

export const SAMLSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  'group_matching_mode?': GroupMatchingModeEnumSchema.describe(
    'How the source determines if an existing group should be used or a new group created.',
  ),
  pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
  'issuer_override?': type('string').describe(
    'Also known as Entity ID. Defaults to the Metadata URL.',
  ),
  sso_url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('URL that the initial Login request is sent to.'),
  'slo_url?': type('string.url | null').describe(
    'Optional URL if your IDP supports Single-Logout.',
  ),
  'allow_idp_initiated?': type('boolean').describe(
    'Allows authentication flows initiated by the IdP. This can be a security risk, as no validation of the request ID is done.',
  ),
  'force_authn?': type('boolean').describe(
    'When enabled, the IdP will re-authenticate the user even if a session exists.',
  ),
  'name_id_policy?': SAMLNameIDPolicyEnumSchema.describe(
    'Format of the NameID Policy sent to the IdP. Select Unspecified to let the IdP choose the format of the NameID it returns.',
  ),
  'binding_type?': BindingTypeEnumSchema,
  'verification_kp?': type('string.uuid | null').describe(
    "When selected, incoming assertion's Signatures will be validated against this certificate. To allow unsigned Requests, leave on default.",
  ),
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Identity Provider.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'temporary_user_delete_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "Time offset when temporary users should be deleted. This only applies if your IDP uses the NameID Format 'transient', and the user doesn't log out manually. (Format: hours=1;minutes=2;seconds=3).",
    ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'signed_assertion?': 'boolean',
  'signed_response?': 'boolean',
}).describe('SAMLSource Serializer')

export type SAMLSourceRequestSchema = typeof SAMLSourceRequestSchema.infer

export const SCIMMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('SCIMMapping Serializer')

export type SCIMMappingRequestSchema = typeof SCIMMappingRequestSchema.infer

export const SCIMProviderGroupRequestSchema = type({
  scim_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  group: 'string.uuid',
  provider: 'number.integer',
}).describe('SCIMProviderGroup Serializer')

export type SCIMProviderGroupRequestSchema = typeof SCIMProviderGroupRequestSchema.infer

export const SCIMProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'property_mappings?': 'string.uuid[]',
  'property_mappings_group?': type('string.uuid[]').describe(
    'Property mappings used for group creation/updating.',
  ),
  url: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Base URL to SCIM requests, usually ends in /v2'),
  'verify_certificates?': 'boolean',
  'token?': type('string').describe('Authentication token'),
  'auth_mode?': SCIMAuthenticationModeEnumSchema,
  'auth_basic_user?': type('string').describe('Username used for Basic authentication'),
  'auth_basic_password?': type('string').describe('Password used for Basic authentication'),
  'auth_oauth?': type('string.uuid | null').describe('OAuth Source used for authentication'),
  'auth_oauth_params?': type({ '[string]': 'unknown' }).describe(
    'Additional OAuth parameters, such as grant_type',
  ),
  'compatibility_mode?': CompatibilityModeEnumSchema.describe(
    'Alter authentik behavior for vendor-specific SCIM implementations.',
  ),
  'service_provider_config_cache_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Cache duration for ServiceProviderConfig responses. Set minutes=0 to disable.'),
  'exclude_users_service_account?': 'boolean',
  'sync_page_size?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Controls the number of objects synced in a single task',
  ),
  'sync_page_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timeout for synchronization of a single page'),
  'discovery_enabled?': type('boolean').describe(
    'When enabled, authentik will attempt to discover existing resources in the remote system.',
  ),
  'group_filters?': type('string.uuid[]').describe(
    'Group filters used to define sync-scope for groups.',
  ),
  'dry_run?': type('boolean').describe(
    'When enabled, provider will not modify or create objects in the remote system.',
  ),
}).describe('SCIMProvider Serializer')

export type SCIMProviderRequestSchema = typeof SCIMProviderRequestSchema.infer

export const SCIMProviderUserRequestSchema = type({
  scim_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  user: 'number.integer',
  provider: 'number.integer',
}).describe('SCIMProviderUser Serializer')

export type SCIMProviderUserRequestSchema = typeof SCIMProviderUserRequestSchema.infer

export const SCIMSourceGroupRequestSchema = type({
  'id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  external_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  group: 'string.uuid',
  source: 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
}).describe('SCIMSourceGroup Serializer')

export type SCIMSourceGroupRequestSchema = typeof SCIMSourceGroupRequestSchema.infer

export const SCIMSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('SCIMSourcePropertyMapping Serializer')

export type SCIMSourcePropertyMappingRequestSchema =
  typeof SCIMSourcePropertyMappingRequestSchema.infer

export const SCIMSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('SCIMSource Serializer')

export type SCIMSourceRequestSchema = typeof SCIMSourceRequestSchema.infer

export const SCIMSourceUserRequestSchema = type({
  'id?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  external_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  user: 'number.integer',
  source: 'string.uuid',
  'attributes?': type({ '[string]': 'unknown' }),
}).describe('SCIMSourceUser Serializer')

export type SCIMSourceUserRequestSchema = typeof SCIMSourceUserRequestSchema.infer

export const SMSDeviceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
}).describe('Serializer for sms authenticator devices')

export type SMSDeviceRequestSchema = typeof SMSDeviceRequestSchema.infer

export const SSFProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  signing_key: type('string.uuid').describe('Key used to sign the SSF Events.'),
  'oidc_auth_providers?': 'number.integer[]',
  'event_retention?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'push_verify_certificates?': 'boolean',
}).describe('SSFProvider Serializer')

export type SSFProviderRequestSchema = typeof SSFProviderRequestSchema.infer

export const ScheduleRequestSchema = type({
  'rel_obj_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ).or('null'),
  crontab: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('When to schedule tasks'),
  'paused?': type('boolean').describe('Pause this schedule'),
})

export type ScheduleRequestSchema = typeof ScheduleRequestSchema.infer

export const ScopeMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  scope_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Scope name requested by the client'),
  'description?': type('string').describe(
    "Description shown to the user when consenting. If left empty, the user won't be informed.",
  ),
}).describe('ScopeMapping Serializer')

export type ScopeMappingRequestSchema = typeof ScopeMappingRequestSchema.infer

export const ServerLogRequestSchema = type({
  message: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe("Base serializer class which doesn't implement create/update methods")

export type ServerLogRequestSchema = typeof ServerLogRequestSchema.infer

export const ServiceConnectionStateSchema = type({
  healthy: 'boolean',
  version: 'string',
}).describe('Serializer for Service connection state')

export type ServiceConnectionStateSchema = typeof ServiceConnectionStateSchema.infer

export const UserSelfGroupsSchema = type({ name: 'string', pk: 'string' })

export type UserSelfGroupsSchema = typeof UserSelfGroupsSchema.infer

export const UserSelfRolesSchema = type({ name: 'string', pk: 'string' })

export type UserSelfRolesSchema = typeof UserSelfRolesSchema.infer

export const UserSelfSchema = type({
  pk: 'number.integer',
  username: type('string')
    .and(/^[\w.@+-]+$/)
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
  name: type('string').describe("User's display name."),
  is_active: type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  is_superuser: 'boolean',
  is_current: type('boolean').describe(
    'Return whether this user owns the current browser session.',
  ),
  groups: type(UserSelfGroupsSchema).array(),
  roles: type(UserSelfRolesSchema).array(),
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  avatar: type('string').describe("User's avatar, either a http/https URL or a data URI"),
  uid: 'string',
  settings: type({ '[string]': 'unknown' }).describe(
    'Get user settings with brand and group settings applied',
  ),
  'type?': UserTypeEnumSchema,
  system_permissions: type('string[]').describe('Get all system permissions assigned to the user'),
}).describe('User Serializer for information a user can retrieve about themselves')

export type UserSelfSchema = typeof UserSelfSchema.infer

export const SessionUserSchema = type({
  user: UserSelfSchema,
  'original?': UserSelfSchema,
  users: type(UserSelfSchema).array(),
}).describe(
  'Response for the /user/me endpoint, returns the currently active user (as `user` property)\nand, if this user is being impersonated, the original user in the `original` property.',
)

export type SessionUserSchema = typeof SessionUserSchema.infer

export const SettingsSchema = type({
  'avatars?': type('string').describe('Configure how authentik should show avatars for users.'),
  'base_url?': type('string.url').describe(
    'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
  ),
  'default_user_change_name?': type('boolean').describe(
    'Enable the ability for users to change their name.',
  ),
  'default_user_change_email?': type('boolean').describe(
    'Enable the ability for users to change their email address.',
  ),
  'default_user_change_username?': type('boolean').describe(
    'Enable the ability for users to change their username.',
  ),
  'event_retention?': type('string').describe(
    'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
  ),
  'reputation_lower_limit?': type('number.integer >= -2147483648 & number.integer <= 0').describe(
    'Reputation cannot decrease lower than this value. Zero or negative.',
  ),
  'reputation_upper_limit?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Reputation cannot increase higher than this value. Zero or positive.',
  ),
  'footer_links?': 'unknown',
  'gdpr_compliance?': type('boolean').describe(
    "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
  ),
  'impersonation?': type('boolean').describe('Globally enable/disable impersonation.'),
  'impersonation_require_reason?': type('boolean').describe(
    'Require administrators to provide a reason for impersonating a user.',
  ),
  'default_token_duration?': type('string').describe('Default token duration'),
  'default_token_length?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Default token length',
  ),
  'pagination_default_page_size?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe('Default page size for API responses, if no size was requested.'),
  'pagination_max_page_size?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Maximum page size',
  ),
  flags: type({
    core_default_app_access: type('boolean').describe(
      'Applications with no policies bound can be accessed by any user.',
    ),
    enterprise_audit_include_expanded_diff: type('boolean').describe(
      'Include additional information in audit logs, may incur a performance penalty.',
    ),
    flows_continuous_login: type('boolean').describe(
      'Upon successful authentication, re-start authentication in other open tabs.',
    ),
    rbac_custom_permissions: type('boolean').describe(
      'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
    ),
  }),
}).describe('Settings Serializer')

export type SettingsSchema = typeof SettingsSchema.infer

export const SettingsRequestSchema = type({
  'avatars?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Configure how authentik should show avatars for users.'),
  'base_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Configure the base URL under which this authentik instance is reachable, e.g. https://authentik.company',
    ),
  'default_user_change_name?': type('boolean').describe(
    'Enable the ability for users to change their name.',
  ),
  'default_user_change_email?': type('boolean').describe(
    'Enable the ability for users to change their email address.',
  ),
  'default_user_change_username?': type('boolean').describe(
    'Enable the ability for users to change their username.',
  ),
  'event_retention?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Events will be deleted after this duration.(Format: weeks=3;days=2;hours=3,seconds=2).',
    ),
  'reputation_lower_limit?': type('number.integer >= -2147483648 & number.integer <= 0').describe(
    'Reputation cannot decrease lower than this value. Zero or negative.',
  ),
  'reputation_upper_limit?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Reputation cannot increase higher than this value. Zero or positive.',
  ),
  'footer_links?': 'unknown',
  'gdpr_compliance?': type('boolean').describe(
    "When enabled, all the events caused by a user will be deleted upon the user's deletion.",
  ),
  'impersonation?': type('boolean').describe('Globally enable/disable impersonation.'),
  'impersonation_require_reason?': type('boolean').describe(
    'Require administrators to provide a reason for impersonating a user.',
  ),
  'default_token_duration?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Default token duration'),
  'default_token_length?': type('number.integer >= 1 & number.integer <= 2147483647').describe(
    'Default token length',
  ),
  'pagination_default_page_size?': type(
    'number.integer >= 0 & number.integer <= 2147483647',
  ).describe('Default page size for API responses, if no size was requested.'),
  'pagination_max_page_size?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Maximum page size',
  ),
  flags: type({
    core_default_app_access: type('boolean').describe(
      'Applications with no policies bound can be accessed by any user.',
    ),
    enterprise_audit_include_expanded_diff: type('boolean').describe(
      'Include additional information in audit logs, may incur a performance penalty.',
    ),
    flows_continuous_login: type('boolean').describe(
      'Upon successful authentication, re-start authentication in other open tabs.',
    ),
    rbac_custom_permissions: type('boolean').describe(
      'Let permission checks decide API access. While enabled, every API request costs an additional database query.',
    ),
  }),
}).describe('Settings Serializer')

export type SettingsRequestSchema = typeof SettingsRequestSchema.infer

export const SourceStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  source: 'string.uuid',
  'resume_timeout?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Amount of time a user can take to return from the source to continue the flow (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'resume_on_match_failures?': type(ResumeOnMatchFailuresEnumSchema)
    .array()
    .describe('Source matching failure reasons for which the flow should resume.'),
}).describe('SourceStage Serializer')

export type SourceStageRequestSchema = typeof SourceStageRequestSchema.infer

export const StaticDeviceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
}).describe('Serializer for static authenticator devices')

export type StaticDeviceRequestSchema = typeof StaticDeviceRequestSchema.infer

export const SyncObjectModelEnumSchema = type(
  "'authentik.core.models.User' | 'authentik.core.models.Group'",
)

export type SyncObjectModelEnumSchema = typeof SyncObjectModelEnumSchema.infer

export const SyncObjectRequestSchema = type({
  sync_object_model: SyncObjectModelEnumSchema,
  sync_object_id: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'override_dry_run?': 'boolean',
}).describe('Sync object serializer')

export type SyncObjectRequestSchema = typeof SyncObjectRequestSchema.infer

export const SyncObjectResultSchema = type({ messages: type(LogEventSchema).array() }).describe(
  'Result of a single object sync',
)

export type SyncObjectResultSchema = typeof SyncObjectResultSchema.infer

export const SyncStatusSchema = type({
  is_running: 'boolean',
  'last_successful_sync?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_sync_status?': TaskAggregatedStatusEnumSchema,
}).describe('Provider/source sync status')

export type SyncStatusSchema = typeof SyncStatusSchema.infer

export const SystemInfoSchema = type({
  http_headers: type({ '[string]': 'string' }).describe('Get HTTP Request headers'),
  http_host: type('string').describe('Get HTTP host'),
  http_is_secure: type('boolean').describe('Get HTTP Secure flag'),
  runtime: type({
    python_version: 'string',
    environment: 'string',
    architecture: 'string',
    platform: 'string',
    uname: 'string',
    openssl_version: 'string',
    openssl_fips_enabled: 'boolean | null',
    authentik_version: 'string',
  }).describe('Get versions'),
  brand: type('string').describe('Currently active brand'),
  server_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Current server time'),
  embedded_outpost_disabled: type('boolean').describe('Whether the embedded outpost is disabled'),
  embedded_outpost_host: type('string').describe('Get the FQDN configured on the embedded outpost'),
  base_url: type('string').describe('Configured external base URL. Can be empty'),
  postgresql: type(
    type({
      version: 'string',
      jit: 'string',
      jit_source: 'string',
      ssl: 'boolean',
      ssl_version: 'string | null',
      ssl_cipher: 'string | null',
    }),
  )
    .or('null')
    .describe("PostgreSQL information for this request's database connection"),
}).describe('Get system information.')

export type SystemInfoSchema = typeof SystemInfoSchema.infer

export const TOTPDeviceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name of this device.'),
}).describe('Serializer for totp authenticator devices')

export type TOTPDeviceRequestSchema = typeof TOTPDeviceRequestSchema.infer

export const TelegramAuthRequestSchema = type({
  id: 'number.integer',
  'first_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'username?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'photo_url?': type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  auth_date: 'number.integer',
  hash: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
})

export type TelegramAuthRequestSchema = typeof TelegramAuthRequestSchema.infer

export const TelegramSourcePropertyMappingRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  expression: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('TelegramSourcePropertyMapping Serializer')

export type TelegramSourcePropertyMappingRequestSchema =
  typeof TelegramSourcePropertyMappingRequestSchema.infer

export const TelegramSourceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Source's display Name."),
  slug: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Internal source name, used in URLs.'),
  'enabled?': 'boolean',
  'promoted?': type('boolean').describe(
    'When enabled, this source will be displayed as a prominent button on the login page, instead of a small icon.',
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow to use when authenticating existing users.',
  ),
  'enrollment_flow?': type('string.uuid | null').describe('Flow to use when enrolling new users.'),
  'user_property_mappings?': 'string.uuid[]',
  'group_property_mappings?': 'string.uuid[]',
  'policy_engine_mode?': PolicyEngineModeSchema,
  'user_matching_mode?': UserMatchingModeEnumSchema.describe(
    'How the source determines if an existing user should be authenticated or a new user enrolled.',
  ),
  'user_path_template?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'icon?': 'string',
  bot_username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Telegram bot username'),
  bot_token: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Telegram bot token'),
  'request_message_access?': type('boolean').describe(
    'Request access to send messages from your bot.',
  ),
  pre_authentication_flow: type('string.uuid').describe('Flow used before authentication.'),
}).describe('Source Serializer')

export type TelegramSourceRequestSchema = typeof TelegramSourceRequestSchema.infer

export const TokenRequestSchema = type({
  'managed?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Objects that are managed by authentik. These objects are created and updated automatically. This flag only indicates that an object can be overwritten by migrations. You can still modify the objects via the API, but expect changes to be overwritten in a later update.',
    ),
  identifier: type('string')
    .and(/^[-a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  'intent?': IntentEnumSchema,
  'user?': 'number.integer',
  'description?': 'string',
  'expires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'expiring?': 'boolean',
}).describe('Token Serializer')

export type TokenRequestSchema = typeof TokenRequestSchema.infer

export const TokenSetKeyRequestSchema = type({
  key: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe("Set token's key")

export type TokenSetKeyRequestSchema = typeof TokenSetKeyRequestSchema.infer

export const TokenViewSchema = type({ key: 'string' }).describe("Show token's current key")

export type TokenViewSchema = typeof TokenViewSchema.infer

export const WSFederationProviderRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'authentication_flow?': type('string.uuid | null').describe(
    'Flow used for authentication when the associated application is accessed by an un-authenticated user.',
  ),
  authorization_flow: type('string.uuid').describe('Flow used when authorizing this provider.'),
  invalidation_flow: type('string.uuid').describe('Flow used ending the session from a provider.'),
  'property_mappings?': 'string.uuid[]',
  reply_url: type('string.url').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  wtrealm: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'assertion_valid_not_before?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion valid not before current time + this value (Format: hours=-1;minutes=-2;seconds=-3).',
    ),
  'assertion_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Assertion not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'session_valid_not_on_or_after?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Session not valid on or after current time + this value (Format: hours=1;minutes=2;seconds=3).',
    ),
  'name_id_mapping?': type('string.uuid | null').describe(
    'Configure how the NameID value will be created. When left empty, the NameIDPolicy of the incoming request will be considered',
  ),
  'authn_context_class_ref_mapping?': type('string.uuid | null').describe(
    'Configure how the AuthnContextClassRef value will be created. When left empty, the AuthnContextClassRef will be set based on which authentication methods the user used to authenticate.',
  ),
  'saml_version?': WSFedSAMLVersionEnumSchema.describe(
    'SAML assertion version to issue in the security token. Microsoft Entra ID and classic ADFS-style relying parties typically require SAML 1.1.',
  ),
  'digest_algorithm?': DigestAlgorithmEnumSchema,
  'signature_algorithm?': SignatureAlgorithmEnumSchema,
  'signing_kp?': type('string.uuid | null').describe(
    'Keypair used to sign outgoing Responses going to the Service Provider.',
  ),
  'encryption_kp?': type('string.uuid | null').describe(
    'When selected, incoming assertions are encrypted by the IdP using the public key of the encryption keypair. The assertion is decrypted by the SP using the the private key.',
  ),
  'encryption_algorithm?': EncryptionAlgorithmEnumSchema.describe(
    'Block cipher used to encrypt the assertion.',
  ),
  'sign_assertion?': 'boolean',
  'sign_logout_request?': 'boolean',
  'default_name_id_policy?': SAMLNameIDPolicyEnumSchema,
}).describe('WSFederationProvider Serializer')

export type WSFederationProviderRequestSchema = typeof WSFederationProviderRequestSchema.infer

export const ModelRequestSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(GoogleWorkspaceProviderRequestSchema).and({
                      provider_model:
                        "'authentik_providers_google_workspace.googleworkspaceprovider'",
                    }),
                  ).or(
                    type(LDAPProviderRequestSchema).and({
                      provider_model: "'authentik_providers_ldap.ldapprovider'",
                    }),
                  ),
                ).or(
                  type(MicrosoftEntraProviderRequestSchema).and({
                    provider_model: "'authentik_providers_microsoft_entra.microsoftentraprovider'",
                  }),
                ),
              ).or(
                type(OAuth2ProviderRequestSchema).and({
                  provider_model: "'authentik_providers_oauth2.oauth2provider'",
                }),
              ),
            ).or(
              type(ProxyProviderRequestSchema).and({
                provider_model: "'authentik_providers_proxy.proxyprovider'",
              }),
            ),
          ).or(
            type(RACProviderRequestSchema).and({
              provider_model: "'authentik_providers_rac.racprovider'",
            }),
          ),
        ).or(
          type(RadiusProviderRequestSchema).and({
            provider_model: "'authentik_providers_radius.radiusprovider'",
          }),
        ),
      ).or(
        type(SAMLProviderRequestSchema).and({
          provider_model: "'authentik_providers_saml.samlprovider'",
        }),
      ),
    ).or(
      type(SCIMProviderRequestSchema).and({
        provider_model: "'authentik_providers_scim.scimprovider'",
      }),
    ),
  ).or(
    type(SSFProviderRequestSchema).and({ provider_model: "'authentik_providers_ssf.ssfprovider'" }),
  ),
).or(
  type(WSFederationProviderRequestSchema).and({
    provider_model: "'authentik_providers_ws_federation.wsfederationprovider'",
  }),
)

export type ModelRequestSchema = typeof ModelRequestSchema.infer

export const TransactionPolicyBindingRequestSchema = type({
  'policy?': 'string.uuid | null',
  'group?': 'string.uuid | null',
  'user?': 'number.integer | null',
  'negate?': type('boolean').describe(
    'Negates the outcome of the policy. Messages are unaffected.',
  ),
  'enabled?': 'boolean',
  'dry_run?': type('boolean').describe('Execute the policy but ignore its result.'),
  order: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timeout?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Timeout after which Policy execution is terminated.',
  ),
  'failure_result?': type('boolean').describe('Result if the Policy execution fails.'),
}).describe('PolicyBindingSerializer which does not require target as target is set implicitly')

export type TransactionPolicyBindingRequestSchema =
  typeof TransactionPolicyBindingRequestSchema.infer

export const TransactionApplicationRequestSchema = type({
  app: ApplicationRequestSchema,
  provider_model: ProviderModelEnumSchema,
  provider: ModelRequestSchema,
  'policy_bindings?': type(TransactionPolicyBindingRequestSchema).array(),
}).describe('Serializer for creating a provider and an application in one transaction')

export type TransactionApplicationRequestSchema = typeof TransactionApplicationRequestSchema.infer

export const TransactionApplicationResponseSchema = type({
  applied: 'boolean',
  logs: 'string[]',
}).describe('Transactional creation response')

export type TransactionApplicationResponseSchema = typeof TransactionApplicationResponseSchema.infer

export const TypeCreateSchema = type({
  name: 'string',
  description: 'string',
  component: 'string',
  model_name: 'string',
  'icon_url?': 'string',
  'icon_themed_urls?': type(ThemedUrlsSchema).or('null'),
  'requires_enterprise?': 'boolean',
  'deprecated?': 'boolean',
}).describe('Types of an object that can be created')

export type TypeCreateSchema = typeof TypeCreateSchema.infer

export const UniquePasswordPolicyRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'execution_logging?': type('boolean').describe(
    'When this option is enabled, all executions of this policy will be logged. By default, only execution errors are logged.',
  ),
  'password_field?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Field key to check, field keys defined in Prompt stages are available.'),
  'num_historical_passwords?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'Number of passwords to check against.',
  ),
}).describe('Password Uniqueness Policy Serializer')

export type UniquePasswordPolicyRequestSchema = typeof UniquePasswordPolicyRequestSchema.infer

export const UpdateVersionReasonSchema = type(
  "'bugfix' | 'feature' | 'security' | 'other'",
).describe('Reason why an authentik update was released')

export type UpdateVersionReasonSchema = typeof UpdateVersionReasonSchema.infer

export const UpdateVersionInfoSchema = type({
  version: 'string',
  changelog: 'string',
  changelog_url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
  reason: UpdateVersionReasonSchema,
  'valid?': 'boolean',
})

export type UpdateVersionInfoSchema = typeof UpdateVersionInfoSchema.infer

export const UsageEnumSchema = type("'media'")

export type UsageEnumSchema = typeof UsageEnumSchema.infer

export const UsedByActionEnumSchema = type(
  "'cascade' | 'cascade_many' | 'set_null' | 'set_default' | 'left_dangling'",
)

export type UsedByActionEnumSchema = typeof UsedByActionEnumSchema.infer

export const UsedBySchema = type({
  app: 'string',
  model_name: 'string',
  pk: 'string',
  name: 'string',
  action: UsedByActionEnumSchema,
}).describe('A list of all objects referencing the queried object')

export type UsedBySchema = typeof UsedBySchema.infer

export const UserAccountLockdownRequestSchema = type({
  'user?': type('number.integer | null').describe(
    'User to lock. If omitted, locks the current user (self-service).',
  ),
}).describe('Choose the target account before starting the lockdown flow.')

export type UserAccountLockdownRequestSchema = typeof UserAccountLockdownRequestSchema.infer

export const UserAccountRequestSchema = type({ pk: 'number.integer' }).describe(
  'Account adding/removing operations',
)

export type UserAccountRequestSchema = typeof UserAccountRequestSchema.infer

export const UserAccountSerializerForRoleRequestSchema = type({ pk: 'number.integer' }).describe(
  'Account adding/removing operations',
)

export type UserAccountSerializerForRoleRequestSchema =
  typeof UserAccountSerializerForRoleRequestSchema.infer

export const UserDeleteStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('UserDeleteStage Serializer')

export type UserDeleteStageRequestSchema = typeof UserDeleteStageRequestSchema.infer

export const UserExpirationRuleUserSchema = type({
  pk: 'number.integer',
  username: 'string',
  name: 'string',
}).describe("Base serializer class which doesn't implement create/update methods")

export type UserExpirationRuleUserSchema = typeof UserExpirationRuleUserSchema.infer

export const UserExpirationRulePendingPreviewSchema = type({
  id: 'string.uuid',
  user: UserExpirationRuleUserSchema,
  previous_action: OffboardingActionEnumSchema,
  action: type(OffboardingActionEnumSchema).or('null'),
  previous_scheduled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  scheduled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  previous_revoke_sessions: 'boolean',
  revoke_sessions: 'boolean | null',
  previous_revoke_tokens: 'boolean',
  revoke_tokens: 'boolean | null',
}).describe("Base serializer class which doesn't implement create/update methods")

export type UserExpirationRulePendingPreviewSchema =
  typeof UserExpirationRulePendingPreviewSchema.infer

export const UserExpirationRulePendingPreviewGroupSchema = type({
  count: 'number.integer',
  offboardings: type(UserExpirationRulePendingPreviewSchema).array(),
}).describe("Base serializer class which doesn't implement create/update methods")

export type UserExpirationRulePendingPreviewGroupSchema =
  typeof UserExpirationRulePendingPreviewGroupSchema.infer

export const UserExpirationRulePreviewSchema = type({
  count: 'number.integer',
  users: type(UserExpirationRuleUserSchema).array(),
  updated: UserExpirationRulePendingPreviewGroupSchema,
  taken_over: UserExpirationRulePendingPreviewGroupSchema,
  removed: UserExpirationRulePendingPreviewGroupSchema,
}).describe("Base serializer class which doesn't implement create/update methods")

export type UserExpirationRulePreviewSchema = typeof UserExpirationRulePreviewSchema.infer

export const UserExpirationRuleRequestSchema = type({
  'pk?': 'string.uuid',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'enabled?': 'boolean',
  'activity_basis?': ActivityBasisEnumSchema.describe(
    'Measure inactivity from the last login or successful user activity.',
  ),
  'group?': type('string.uuid | null').describe(
    'Only expire members of this group (including descendant groups). Leave empty to apply to every user.',
  ),
  'user_types?': type(UserTypeEnumSchema)
    .array()
    .describe('Only expire users of these types. Service accounts are excluded by default.'),
  'inactivity_duration?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('How long a user may be inactive before they are expired.'),
  'action?': OffboardingActionEnumSchema,
  'revoke_sessions?': 'boolean',
  'revoke_tokens?': 'boolean',
  'warn_before?': type('string | null').describe(
    'Schedule the offboarding and notify the user this long before they expire. Leave empty to expire users without warning.',
  ),
  'notification_transports?': type('string.uuid[]').describe(
    'Select which transports should be used to warn the user. If none are selected, the notification will only be shown in the authentik UI.',
  ),
  'exclude_superusers?': type('boolean').describe('Never expire members of a superuser group.'),
  'policy_engine_mode?': PolicyEngineModeSchema,
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type UserExpirationRuleRequestSchema = typeof UserExpirationRuleRequestSchema.infer

export const UserKerberosSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('User source connection')

export type UserKerberosSourceConnectionRequestSchema =
  typeof UserKerberosSourceConnectionRequestSchema.infer

export const UserLDAPSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('User source connection')

export type UserLDAPSourceConnectionRequestSchema =
  typeof UserLDAPSourceConnectionRequestSchema.infer

export const UserLoginStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'session_duration?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Determines how long a session lasts. Default of 0 means that the sessions lasts until the browser is closed. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'terminate_other_sessions?': type('boolean').describe(
    'Terminate all other sessions of the user logging in.',
  ),
  'remember_me_offset?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Offset the session will be extended by when the user picks the remember me option. Default of 0 means that the remember me option will not be shown. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
  'network_binding?': NetworkBindingEnumSchema.describe(
    'Bind sessions created by this stage to the configured network',
  ),
  'geoip_binding?': GeoipBindingEnumSchema.describe(
    'Bind sessions created by this stage to the configured GeoIP location',
  ),
  'remember_device?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'When set to a non-zero value, authentik will save a cookie with a longer expiry,to remember the device the user is logging in from. (Format: hours=-1;minutes=-2;seconds=-3)',
    ),
}).describe('UserLoginStage Serializer')

export type UserLoginStageRequestSchema = typeof UserLoginStageRequestSchema.infer

export const UserLogoutStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('UserLogoutStage Serializer')

export type UserLogoutStageRequestSchema = typeof UserLogoutStageRequestSchema.infer

export const UserOAuthSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'access_token?': 'string | null',
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('User source connection')

export type UserOAuthSourceConnectionRequestSchema =
  typeof UserOAuthSourceConnectionRequestSchema.infer

export const UserOffboardingRequestSchema = type({
  user: 'number.integer',
  scheduled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Absolute time at which the offboarding action is executed.'),
  'action?': OffboardingActionEnumSchema,
  'revoke_sessions?': type('boolean').describe(
    "Revoke all of the user's sessions when offboarding.",
  ),
  'revoke_tokens?': type('boolean').describe("Revoke all of the user's tokens when offboarding."),
}).describe(
  'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
)

export type UserOffboardingRequestSchema = typeof UserOffboardingRequestSchema.infer

export const UserPasswordHashSetRequestSchema = type({
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'override?': type('boolean').describe(
    "Import a valid password hash even when its parameters do not match authentik's current password hashing settings.",
  ),
}).describe("Payload to set a users' password hash directly")

export type UserPasswordHashSetRequestSchema = typeof UserPasswordHashSetRequestSchema.infer

export const UserPasswordSetRequestSchema = type({
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe("Payload to set a users' password directly")

export type UserPasswordSetRequestSchema = typeof UserPasswordSetRequestSchema.infer

export const UserPathSchema = type({ paths: 'string[]' })

export type UserPathSchema = typeof UserPathSchema.infer

export const UserPlexSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  plex_token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('User source connection')

export type UserPlexSourceConnectionRequestSchema =
  typeof UserPlexSourceConnectionRequestSchema.infer

export const UserRecoveryEmailRequestSchema = type({
  'token_duration?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  email_stage: 'string.uuid',
}).describe('Payload to create and email a recovery link')

export type UserRecoveryEmailRequestSchema = typeof UserRecoveryEmailRequestSchema.infer

export const UserRecoveryLinkRequestSchema = type({
  'token_duration?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('Payload to create a recovery link')

export type UserRecoveryLinkRequestSchema = typeof UserRecoveryLinkRequestSchema.infer

export const UserRequestSchema = type({
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  name: type('string').describe("User's display name."),
  'is_active?': type('boolean').describe(
    'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
  ),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'groups?': 'string.uuid[]',
  'roles?': 'string.uuid[]',
  'email?': type('string.email').narrow(
    (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
  ),
  'attributes?': type({ '[string]': 'unknown' }),
  'path?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?': UserTypeEnumSchema,
}).describe('User Serializer')

export type UserRequestSchema = typeof UserRequestSchema.infer

export const UserSAMLSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('User source connection')

export type UserSAMLSourceConnectionRequestSchema =
  typeof UserSAMLSourceConnectionRequestSchema.infer

export const UserServiceAccountRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'create_group?': 'boolean',
  'expiring?': 'boolean',
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('If not provided, valid for 360 days'),
}).describe('Payload to create a service account')

export type UserServiceAccountRequestSchema = typeof UserServiceAccountRequestSchema.infer

export const UserServiceAccountResponseSchema = type({
  username: 'string',
  token: 'string',
  user_uid: 'string',
  user_pk: 'number.integer',
  'group_pk?': 'string',
})

export type UserServiceAccountResponseSchema = typeof UserServiceAccountResponseSchema.infer

export const UserSettingSchema = type({
  object_uid: 'string',
  component: 'string',
  title: 'string',
  'configure_url?': 'string',
  'icon_url?': 'string',
  'icon_themed_urls?': type(ThemedUrlsSchema).or('null'),
}).describe('Serializer for User settings for stages and sources')

export type UserSettingSchema = typeof UserSettingSchema.infer

export const UserSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('User source connection')

export type UserSourceConnectionRequestSchema = typeof UserSourceConnectionRequestSchema.infer

export const UserSwitchActionEnumSchema = type("'add' | 'switch'")

export type UserSwitchActionEnumSchema = typeof UserSwitchActionEnumSchema.infer

export const UserSwitchRequestSchema = type({
  'action?': UserSwitchActionEnumSchema,
  'user_pk?': 'number.integer',
}).describe('Request to add or switch users in the current browser.')

export type UserSwitchRequestSchema = typeof UserSwitchRequestSchema.infer

export const UserSwitchResponseSchema = type({ redirect: 'string' }).describe(
  'Redirect returned after planning a user switch.',
)

export type UserSwitchResponseSchema = typeof UserSwitchResponseSchema.infer

export const UserTelegramSourceConnectionRequestSchema = type({
  source: 'string.uuid',
  identifier: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe('User source connection')

export type UserTelegramSourceConnectionRequestSchema =
  typeof UserTelegramSourceConnectionRequestSchema.infer

export const UserWriteStageRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'user_creation_mode?': UserCreationModeEnumSchema,
  'create_users_as_inactive?': type('boolean').describe(
    'When set, newly created users are inactive and cannot login.',
  ),
  'create_users_group?': type('string.uuid | null').describe(
    'Optionally add newly created users to this group.',
  ),
  'user_type?': UserTypeEnumSchema,
  'user_path_template?': 'string',
}).describe('UserWriteStage Serializer')

export type UserWriteStageRequestSchema = typeof UserWriteStageRequestSchema.infer

export const ValidationErrorSchema = type({ 'non_field_errors?': 'string[]', 'code?': 'string' })
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['non_field_errors', 'code'].includes(key) || type('unknown').allows(value),
    ),
  )
  .describe('Validation Error')

export type ValidationErrorSchema = typeof ValidationErrorSchema.infer

export const VersionSchema = type({
  version_current: type('string').describe('Get current version'),
  version_latest: UpdateVersionInfoSchema,
  build_hash: type('string').describe('Get build hash, if version is not latest or released'),
  outdated: type('boolean').describe("Check if we're running the latest version"),
  outpost_outdated: type('boolean').describe(
    'Check if any outpost is outdated/has a version mismatch',
  ),
}).describe('Get running and latest version.')

export type VersionSchema = typeof VersionSchema.infer

export const VersionHistorySchema = type({
  id: 'number.integer',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  version: 'string',
  build: 'string',
}).describe('VersionHistory Serializer')

export type VersionHistorySchema = typeof VersionHistorySchema.infer

export const WebAuthnDeviceRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
}).describe('Serializer for WebAuthn authenticator devices')

export type WebAuthnDeviceRequestSchema = typeof WebAuthnDeviceRequestSchema.infer

export const WorkerSchema = type({
  worker_id: 'string',
  version: 'string',
  version_matching: 'boolean',
})

export type WorkerSchema = typeof WorkerSchema.infer
