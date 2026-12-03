import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AllowedNodeAttributesSchema,
  AwsExternalIdSchema,
  ConfigurationAuditLogSchema,
  ContactSchema,
  DescriptionSchema,
  DeviceSchema,
  DnsConfigurationPreferencesSchema,
  DnsConfigurationResolverSchema,
  DnsConfigurationSchema,
  DnsPreferencesSchema,
  DnsSearchPathsSchema,
  KeyCapabilitiesSchema,
  KeySchema,
  LogTypeSchema,
  LogstreamEndpointConfigurationSchema,
  LogstreamEndpointPublishingStatusSchema,
  NameSchema,
  NetworkFlowLogSchema,
  OAuthAppSchema,
  PostureIntegrationSchema,
  ProviderTypeSchema,
  RedirectURIsSchema,
  ScopesSchema,
  ServiceHostInfoSchema,
  SplitDnsSchema,
  SubscriptionsSchema,
  TailnetSettingsSchema,
  UserInviteSchema,
  UserSchema,
  VIPServiceApprovalSchema,
  VIPServiceInfoSchema,
  WebhookSchema,
} from '../components'

export const getTailnetTailnetDevices = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/devices',
    tags: ['Devices'],
    summary: 'List tailnet devices',
    description: 'Lists the devices in a tailnet.\n\nOAuth Scope: `devices:core:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      'fields?': type("'all' | 'default'"),
      '<field>=<value> filters?': type('string'),
    }),
  )
  .output(type({ 'devices?': type(DeviceSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTailnetTailnet = os
  .route({
    method: 'DELETE',
    path: '/tailnet/{tailnet}',
    tags: ['Organizations'],
    summary: 'Delete a tailnet',
    description:
      'Delete the specified tailnet and all of its users, devices, and configuration.\n\n[API-only tailnets](https://tailscale.com/docs/features/tailnet-creation-api) can be deleted using an access\ntoken for the tailnet being deleted. You can get a tailnet-specific access token by exchanging either the OAuth\nclient credentials returned when the tailnet was created or an OAuth client from the creating tailnet that has\nthe `all` scope.\n\nOAuth Scope: `all`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTailnetTailnetDeviceAttributes = os
  .route({
    method: 'PATCH',
    path: '/tailnet/{tailnet}/device-attributes',
    tags: ['Devices'],
    summary: 'Batch update custom device posture attributes',
    description:
      'Batch updates posture attributes across devices in a tailnet.\n\nThis endpoint uses [JSON Merge Patch](https://datatracker.ietf.org/doc/html/rfc7396) semantics.\nSpecifying `null` for an attribute will delete that attribute.\n\nAttributes must be in the `custom:` namespace.\n\nOAuth Scope: `devices:posture_attributes`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      'nodes?': type({
        '[string]': type({
          '[string]': type(
            type({
              value: type('string | number | boolean').describe('Attribute value.\n'),
              'expiry?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
              ),
            }),
          )
            .or('null')
            .describe(
              'Attribute configuration with value and optional expiry, or `null` to delete the attribute.\n',
            ),
        }).describe('A mapping of attribute name → attribute configuration for this device.\n'),
      }).describe('A mapping of deviceId → posture attributes.\n'),
      'comment?': type('string')
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
        ),
    }),
  )
  .output(type('null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetUserInvites = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/user-invites',
    tags: ['UserInvites'],
    summary: 'List user invites',
    description: 'List all open (not yet accepted) user invites to the tailnet.',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(type(UserInviteSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetUserInvites = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/user-invites',
    tags: ['UserInvites'],
    summary: 'Create user invites',
    description:
      'Create, and optionally email out, new user invites to join the tailnet.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(type(UserInviteSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetLoggingConfiguration = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/logging/configuration',
    tags: ['Logging'],
    summary: 'List configuration audit logs',
    description:
      'List all configuration audit logs for a tailnet.\n\nOAuth Scope: `logs:configuration:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      start: type('string'),
      end: type('string'),
      'actor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'target?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'event?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'ADMIN_CONSOLE.LOGIN',
            'ADMIN_CONSOLE.LOGOUT',
            'API_KEY.CREATE',
            'API_KEY.EXPIRED',
            'API_KEY.REVOKE',
            'BILLING.CANCEL.SUBSCRIPTION',
            'BILLING.CREATE.SUBSCRIPTION',
            'BILLING.UPDATE.ADDRESS',
            'BILLING.UPDATE.BILLING_OWNER',
            'BILLING.UPDATE.EMAIL',
            'BILLING.UPDATE.PAYMENT_INFO',
            'BILLING.UPDATE.STRIPE_CUSTOMER_ID',
            'BILLING.UPDATE.SUBSCRIPTION',
            'FAILED_REQUEST.UPDATE',
            'GROUP.PUSH_GROUP.ATTRIBUTES',
            'GROUP.UPDATE.USER_ROLE',
            'INVITE.ACCEPT.FEATURE',
            'INVITE.ACCEPT.NODE_SHARE',
            'INVITE.ACCEPT.TAILNET_INVITE',
            'INVITE.CREATE.FEATURE',
            'INVITE.CREATE.NODE_SHARE',
            'INVITE.CREATE.TAILNET_INVITE',
            'INVITE.DELETE.NODE_SHARE',
            'INVITE.DELETE.TAILNET_INVITE',
            'INVITE.RESEND.NODE_SHARE',
            'INVITE.RESEND.TAILNET_INVITE',
            'NODE.APPROVE',
            'NODE.CREATE',
            'NODE.CREATE.ATTRIBUTES',
            'NODE.DELETE',
            'NODE.DELETE.ATTRIBUTES',
            'NODE.DISABLE.KEY_EXPIRY',
            'NODE.DISCONNECT_NODE.CLIENT_LOG',
            'NODE.ENABLE.KEY_EXPIRY',
            'NODE.EXPIRED.KEY_EXPIRY_TIME',
            'NODE.LOGIN',
            'NODE.LOGOUT',
            'NODE.REVOKE',
            'NODE.UPDATE.ACL_TAGS',
            'NODE.UPDATE.ALLOWED_IPS',
            'NODE.UPDATE.ATTRIBUTES',
            'NODE.UPDATE.AUTO_APPROVED_ROUTES',
            'NODE.UPDATE.EXIT_NODE',
            'NODE.UPDATE.KEY_EXPIRY_TIME',
            'NODE.UPDATE.MACHINE_NAME',
            'NODE.UPDATE.POSTURE_IDENTITY',
            'NODE.UPDATE.TKA',
            'SHARE.CREATE',
            'SHARE.DELETE',
            'SHARE.UPDATE',
            'TAILNET.ACCEPT.FEATURE',
            'TAILNET.CREATE',
            'TAILNET.CREATE.LOGSTREAM_ENDPOINT',
            'TAILNET.CREATE.POSTURE_INTEGRATION',
            'TAILNET.CREATE.TKA',
            'TAILNET.DELETE.LOGSTREAM_ENDPOINT',
            'TAILNET.DELETE.POSTURE_INTEGRATION',
            'TAILNET.DELETE.TKA',
            'TAILNET.DISABLE.COLLECT_POSTURE_IDENTITY',
            'TAILNET.DISABLE.COLLECT_SERVICES',
            'TAILNET.DISABLE.FILE_SHARING',
            'TAILNET.DISABLE.GEOSTEERING',
            'TAILNET.DISABLE.HTTPS',
            'TAILNET.DISABLE.LOG_EXIT_FLOWS',
            'TAILNET.DISABLE.MACHINE_APPROVAL_NEEDED',
            'TAILNET.DISABLE.MAGIC_DNS',
            'TAILNET.DISABLE.MULLVAD_VPN',
            'TAILNET.DISABLE.NETWORK_FLOW_LOGGING',
            'TAILNET.DISABLE.SCIM',
            'TAILNET.DISABLE.TKA',
            'TAILNET.DISABLE.USER_APPROVAL_REQUIRED',
            'TAILNET.ENABLE.COLLECT_POSTURE_IDENTITY',
            'TAILNET.ENABLE.COLLECT_SERVICES',
            'TAILNET.ENABLE.FILE_SHARING',
            'TAILNET.ENABLE.GEOSTEERING',
            'TAILNET.ENABLE.HTTPS',
            'TAILNET.ENABLE.LOG_EXIT_FLOWS',
            'TAILNET.ENABLE.MACHINE_APPROVAL_NEEDED',
            'TAILNET.ENABLE.MAGIC_DNS',
            'TAILNET.ENABLE.MULLVAD_VPN',
            'TAILNET.ENABLE.NETWORK_FLOW_LOGGING',
            'TAILNET.ENABLE.SCIM',
            'TAILNET.ENABLE.TKA',
            'TAILNET.ENABLE.USER_APPROVAL_REQUIRED',
            'TAILNET.JOIN',
            'TAILNET.JOIN_WAITLIST.FEATURE',
            'TAILNET.LEAVE',
            'TAILNET.UPDATE.ACCOUNT_EMAIL',
            'TAILNET.UPDATE.ACL',
            'TAILNET.UPDATE.DNS_CONFIG',
            'TAILNET.UPDATE.LOGSTREAM_ENDPOINT',
            'TAILNET.UPDATE.MAX_KEY_DURATION',
            'TAILNET.UPDATE.POSTURE_INTEGRATION',
            'TAILNET.UPDATE.ROUTE_SELECTION',
            'TAILNET.UPDATE.SECURITY_EMAIL',
            'TAILNET.UPDATE.SUPPORT_EMAIL',
            'TAILNET.UPDATE.TCD',
            'TAILNET.UPDATE.TKA',
            'TAILNET.VERIFY.ACCOUNT_EMAIL',
            'TAILNET.VERIFY.SECURITY_EMAIL',
            'TAILNET.VERIFY.SUPPORT_EMAIL',
            'USER.APPROVE',
            'USER.CREATE',
            'USER.DELETE',
            'USER.INVITE',
            'USER.PUSH_USER.ATTRIBUTES',
            'USER.RESEND.TAILNET_INVITE',
            'USER.RESTORE',
            'USER.RESTORE_GLOBAL',
            'USER.SUSPEND',
            'USER.SUSPEND_GLOBAL',
            'USER.UPDATE.USER_ROLE',
            'WEBHOOK_ENDPOINT.CREATE',
            'WEBHOOK_ENDPOINT.DELETE',
            'WEBHOOK_ENDPOINT.UPDATE.SECRET',
            'WEBHOOK_ENDPOINT.UPDATE.SUBSCRIBED_EVENTS',
            'WEB_INTERFACE.LOGIN',
            'WEB_INTERFACE.LOGOUT',
            'PAM_CONNECTOR.CREATE',
            'PAM_CONNECTOR.CREATE.ACCESS_TOKEN',
            'PAM_CONNECTOR.DELETE',
            'PAM_CONNECTOR.DISABLE.ACCESS_TOKEN',
            'PAM_CONNECTOR.UPDATE',
            'PAM_SERVICE.CREATE',
            'PAM_SERVICE.DELETE',
            'PAM_SERVICE.UPDATE',
            'PAM_SERVICE_ACCOUNT.CREATE',
            'PAM_SERVICE_ACCOUNT.CREATE.ACCESS_TOKEN',
            'PAM_SERVICE_ACCOUNT.DELETE',
            'PAM_SERVICE_ACCOUNT.UPDATE',
            'PAM_SETTINGS.CREATE.CUSTOM_DOMAIN',
            'PAM_SETTINGS.CREATE.NOTIFICATION',
            'PAM_SETTINGS.CREATE.RECORDING_STORAGE',
            'PAM_SETTINGS.DELETE.CUSTOM_DOMAIN',
            'PAM_SETTINGS.DELETE.NOTIFICATION',
            'PAM_SETTINGS.DELETE.RECORDING_STORAGE',
            'PAM_SETTINGS.UPDATE',
            'PAM_SETTINGS.UPDATE.CUSTOM_DOMAIN',
            'PAM_SETTINGS.UPDATE.NOTIFICATION',
            'PAM_SETTINGS.UPDATE.SETUP_WIZARD',
          ),
        ).array(),
      ),
    }),
  )
  .output(
    type({
      'version?': type('string').describe('Version of audit logs response.'),
      'tailnet?': type('string').describe(
        'The tailnet on which the logged configuration changes were made.',
      ),
      'logs?': type(ConfigurationAuditLogSchema)
        .array()
        .describe('Matching log entries, ordered chronologically.'),
    }).describe("A structured response for all of a Tailnet's audit logs over a period of time."),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetLoggingNetwork = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/logging/network',
    tags: ['Logging'],
    summary: 'List network flow logs',
    description: 'List all network flow logs for a tailnet.\n\nOAuth Scope: `logs:network:read`.\n',
    successDescription:
      'Successful operation. The `logs` field contains an array of [NetworkFlowLog](#model/networkflowlog) objects.',
  })
  .input(type({ tailnet: type('string'), start: type('string'), end: type('string') }))
  .output(
    type({
      'logs?': type(NetworkFlowLogSchema)
        .array()
        .describe('Matching log entries, ordered chronologically.'),
    }).describe(
      "A structured response for all of a Tailnet's network flow logs over a period of time.",
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetLoggingLogTypeStreamStatus = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/logging/{logType}/stream/status',
    tags: ['Logging'],
    summary: 'Get log streaming status',
    description:
      'Retrieve the log streaming status for the provided log type.\n\nOAuth Scope: `log_streaming:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string'), logType: LogTypeSchema }))
  .output(LogstreamEndpointPublishingStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetLoggingLogTypeStream = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/logging/{logType}/stream',
    tags: ['Logging'],
    summary: 'Get log streaming configuration',
    description:
      'Retrieve the log streaming configuration for the provided log type.\n\nOAuth Scope: `log_streaming:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string'), logType: LogTypeSchema }))
  .output(LogstreamEndpointConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTailnetTailnetLoggingLogTypeStream = os
  .route({
    method: 'PUT',
    path: '/tailnet/{tailnet}/logging/{logType}/stream',
    tags: ['Logging'],
    summary: 'Set log streaming configuration',
    description:
      'Set the log streaming configuration for the provided log type.\n\nOAuth Scope: `log_streaming`. `device_invites` and `policy_file` are also required if streaming to a [private endpoint](https://tailscale.com/docs/features/logging/log-streaming#private-endpoints).\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      logType: LogTypeSchema,
      'destinationType?': type(
        "'splunk' | 'elastic' | 'panther' | 'cribl' | 'crowdstrike' | 'datadog' | 'axiom' | 's3'",
      ).describe('The type of system to which logs are being streamed.'),
      'url?': type('string').describe(
        'The URL to which log streams are being posted. If the DestinationType is `s3`, the URL may be (and often is) empty to use the official Amazon S3 endpoint.',
      ),
      'user?': type('string').describe(
        'The username with which log streams to this endpoint are authenticated.',
      ),
      'uploadPeriodMinutes?': type('number.integer <= 1440').describe(
        'An optional number of minutes to wait in between uploading new logs. If the quantity of logs does not fit within a single upload, multiple uploads will be made.',
      ),
      'compressionFormat?': type("'zstd' | 'gzip' | 'none'").describe(
        'The compression algorithm with which to compress logs. `none` disables compression. Defaults to `none`.',
      ),
      'token?': type('string').describe(
        'The token/password with which log streams to this endpoint should be authenticated.',
      ),
      's3Bucket?': type('string').describe(
        'The S3 bucket name. Required if the destinationType is `s3`.',
      ),
      's3Region?': type('string').describe(
        'The region in which the S3 bucket is located. Required if the destinationType is `s3`.',
      ),
      's3KeyPrefix?': type('string').describe(
        'An optional S3 key prefix to prepend to the auto-generated S3 key name.',
      ),
      's3AuthenticationType?': type("'accesskey' | 'rolearn'").describe(
        'What type of authentication to use for S3. Required if the destinationType is `s3`. Tailscale recommends using `rolearn`. See [Amazon documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html).',
      ),
      's3AccessKeyId?': type('string').describe(
        'The S3 access key ID. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
      ),
      's3SecretAccessKey?': type('string').describe(
        'The S3 secret access key. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
      ),
      's3RoleArn?': type('string').describe(
        'The Role ARN that Tailscale should supply to AWS when authenticating using role-based authentication. Required if the destinationType is `s3` and `authenticationType` is `rolearn`.',
      ),
      's3ExternalId?': type('string').describe(
        'The AWS external id that Tailscale supplies when authenticating using role-based authentication. Populated if the destinationType is `s3` and `authenticationType` is `rolearn`. This corresponds to the `externalId` field obtained from [tailnet/{tailnet}/aws-external-id](#tag/logging/POST/tailnet/{tailnet}/aws-external-id).',
      ),
      'gcsBucket?': type('string').describe(
        'The GCS bucket name. Required if the destinationType is `gcs`.',
      ),
      'gcsKeyPrefix?': type('string').describe(
        'An optional GCS key prefix to append to the GCS bucket name.',
      ),
      'gcsScopes?': type('string[]').describe(
        'The GCS scopes needed to be able to write to the GCS bucket.',
      ),
      'gcsCredentials?': type('string').describe(
        'The JSON workload identity credentials from GCS needed for accessing the GCS account.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTailnetTailnetLoggingLogTypeStream = os
  .route({
    method: 'DELETE',
    path: '/tailnet/{tailnet}/logging/{logType}/stream',
    tags: ['Logging'],
    summary: 'Disable log streaming',
    description:
      'Delete the log streaming configuration for the provided log type.\n\nOAuth Scope: `log_streaming`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string'), logType: LogTypeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetAwsExternalId = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/aws-external-id',
    tags: ['Logging'],
    summary: 'Create or get AWS external id',
    description:
      'Get an AWS external id to use for streaming tailnet logs to S3 using role-based authentication,\ncreating a new one for this tailnet when necessary.\n\nOAuth Scope: `log_streaming`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      'reusable?': type('boolean').describe(
        'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
      ),
    }),
  )
  .output(AwsExternalIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicy = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/aws-external-id/{id}/validate-aws-trust-policy',
    tags: ['Logging'],
    summary: 'Validate external ID integration with IAM role trust policy',
    description:
      'Validate that Tailscale can assume your IAM role with (and only with)\nthis external ID.\n\nOAuth Scope: `log_streaming`.\n',
    successDescription: 'Validation succeeded for this external ID and IAM role.',
  })
  .input(
    type({
      tailnet: type('string'),
      id: type('string'),
      'roleArn?': type('string').describe(
        'ARN of the AWS IAM role to validate with this external ID.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetDnsNameservers = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/dns/nameservers',
    tags: ['DNS'],
    summary: 'List DNS nameservers',
    description: 'Lists the global DNS nameservers for a tailnet.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(type({ 'dns?': type('string[]').describe('DNS nameservers.\n') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetDnsNameservers = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/dns/nameservers',
    tags: ['DNS'],
    summary: 'Set DNS nameservers',
    description:
      'Replaces the list of global DNS nameservers for the given tailnet with the list supplied in the request.\n\nNote that changing the list of DNS nameservers may also affect the status of MagicDNS (if MagicDNS is on; learn about [MagicDNS](https://tailscale.com/docs/features/magicdns)).\nIf all nameservers have been removed, MagicDNS will be automatically disabled (until explicitly turned back on by the user).\n',
    successDescription: 'Succesful operation.',
  })
  .input(type({ tailnet: type('string'), 'dns?': type('string[]').describe('DNS nameservers.\n') }))
  .output(
    type({
      'dns?': type('string[]').describe('DNS nameservers.\n'),
      'magicDNS?': type('boolean').describe('Whether MagicDNS is active for this tailnet.\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetDnsPreferences = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/dns/preferences',
    tags: ['DNS'],
    summary: 'Get DNS preferences',
    description: 'Retrieves the DNS preferences that are currently set for the given tailnet.\n',
    successDescription: 'Succesful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(DnsPreferencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetDnsPreferences = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/dns/preferences',
    tags: ['DNS'],
    summary: 'Set DNS preferences',
    description:
      'Set the DNS preferences for a tailnet; specifically, the MagicDNS setting.\nNote that MagicDNS is dependent on DNS servers.\nLearn about [MagicDNS](https://tailscale.com/docs/features/magicdns).\n\nIf there is at least one DNS server, then MagicDNS can be enabled.\nOtherwise, it returns an error.\n\nNote that removing all nameservers will turn off MagicDNS.\nTo reenable it, nameservers must be added back, and MagicDNS must be explicitly turned on.\n',
    successDescription: 'Succesful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      magicDNS: type('boolean').describe('Whether MagicDNS is active for this tailnet.\n'),
    }),
  )
  .output(DnsPreferencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetDnsSearchpaths = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/dns/searchpaths',
    tags: ['DNS'],
    summary: 'List DNS search paths',
    description:
      'Retrieves the list of search paths, also referred to as *search domains*, that is currently set for the given tailnet.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(DnsSearchPathsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetDnsSearchpaths = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/dns/searchpaths',
    tags: ['DNS'],
    summary: 'Set DNS search paths',
    description: 'Replaces the list of search paths for the given tailnet.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      searchPaths: type('string[]').describe('The search domains for the given tailnet.\n'),
    }),
  )
  .output(DnsSearchPathsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetDnsSplitDns = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/dns/split-dns',
    tags: ['DNS'],
    summary: 'Get split DNS',
    description:
      'Retrieves the split DNS settings, which is a map from domains to lists of nameservers, that is currently set for the given tailnet.\n',
    successDescription: 'Succesful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(SplitDnsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTailnetTailnetDnsSplitDns = os
  .route({
    method: 'PUT',
    path: '/tailnet/{tailnet}/dns/split-dns',
    tags: ['DNS'],
    summary: 'Set split DNS',
    description:
      'Replaces the split DNS settings for a given tailnet.\nSetting the value of a mapping to `null` clears the nameservers for that domain.\nSending an empty object clears nameservers for all domains.\n',
    successDescription: 'Succesful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(SplitDnsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTailnetTailnetDnsSplitDns = os
  .route({
    method: 'PATCH',
    path: '/tailnet/{tailnet}/dns/split-dns',
    tags: ['DNS'],
    summary: 'Update split DNS',
    description:
      'Performs partial updates of the split DNS settings for a given tailnet.\nOnly domains specified in the request map will be modified.\nSetting the value of a mapping to `null` clears the nameservers for that domain.\n',
    successDescription: 'Succesful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(SplitDnsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetDnsConfiguration = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/dns/configuration',
    tags: ['DNS'],
    summary: 'Get DNS configuration',
    description:
      'Retrieves the full DNS configuration for a tailnet, including global nameservers, split DNS routes, search paths, and MagicDNS configuration.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(DnsConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetDnsConfiguration = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/dns/configuration',
    tags: ['DNS'],
    summary: 'Set DNS configuration',
    description:
      'Replaces the DNS configuration for the given tailnet.\n\n- `nameservers` defines the global resolvers to use when `preferences.overrideLocalDNS` is true.\n- `splitDNS` maps DNS name suffixes (domains) to lists of resolvers for Split DNS.\n- `searchPaths` sets custom DNS search domain paths.\n- `preferences.overrideLocalDNS` controls whether resolvers in `nameservers` override the local OS configuration (true) or are used or local resolvers are used (false). Defaults to false.\n- `preferences.magicDNS` enables MagicDNS. Defaults to false.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      'nameservers?': type(DnsConfigurationResolverSchema)
        .array()
        .describe(
          'Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.\n',
        ),
      'splitDNS?': type({
        '[string]': type(type(DnsConfigurationResolverSchema).array()).or('null'),
      }).describe(
        'Map of DNS name suffixes (domains) to lists of resolvers for Split DNS and advanced routing overlays.\n',
      ),
      'searchPaths?': type('string[]').describe('Search domain paths to apply.\n'),
      'preferences?': DnsConfigurationPreferencesSchema,
    }),
  )
  .output(DnsConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetKeys = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/keys',
    tags: ['Keys'],
    summary: 'List tailnet keys',
    description:
      'Returns a list of active auth keys, API access tokens and trust credentials.\n\nIf the parameter {all} was not specified, the set of keys returned depends on the access token used to make the request:\n- If the API call is made with a user-owned API access token, this returns only the keys owned by that user.\n- If the API call is made with an access token derived from an OAuth client, this returns all OAuth clients for the tailnet.\n- If the API call is made with an access token derived from a federated identity, this returns all federated identities for the tailnet.\n\nOAuth Scope: `api_access_tokens:read` grants access to personal API access tokens.\n\nOAuth Scope: `auth_keys:read` grants access to machine auth keys.\n\nOAuth Scope: `oauth_keys:read` grants access to OAuth clients and OAuth tokens.\n\nOAuth Scope: `federated_keys:read` grants access to federated identities.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      all: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ 'keys?': type(KeySchema).array().describe('A list of the active keys.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetKeys = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/keys',
    tags: ['Keys'],
    summary: 'Create an auth key or trust credential',
    description:
      'Creates a new [auth key](https://tailscale.com/docs/features/access-control/auth-keys), or [trust credential](https://tailscale.com/docs/reference/trust-credentials) in the specified tailnet.\nTrust credentials include [OAuth clients](https://tailscale.com/docs/features/oauth-clients) and [federated identities](https://tailscale.com/docs/features/workload-identity-federation).\nThe key will be associated with the user who owns the API access token used to make this call,\nor, if the call is made with an access token derived from an OAuth client or federated identity, the key will be owned by the tailnet.\n\nReturns a JSON object with the generated key.\nThe key should be recorded and kept safe and secure because it wields the capabilities or scopes specified in the request.\nThe identity of the key is embedded in the key itself and can be used to perform operations on the key (e.g., revoking it or retrieving information about it).\nThe full key can no longer be retrieved after the initial response.\n\nOAuth Scope: `auth_keys` grants access to create machine auth keys. If you include `nodeAttributes` in the request body, you must also have `devices:posture_attributes`.\n\nOAuth Scope: `oauth_keys` grants access to create OAuth clients.\n\nOAuth Scope: `federated_keys` grants access to created federated identities.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      'keyType?': type("'auth' | 'client' | 'federated'").describe(
        'The type of key to create. Defaults to "auth" if omitted.\n',
      ),
      'description?': type('string').describe(
        'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
      ),
      'capabilities?': KeyCapabilitiesSchema,
      'expirySeconds?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
        ),
      'scopes?': type('string[]').describe(
        'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
      ),
      'tags?': type('string[]').describe(
        'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
      ),
      'issuer?': type('string.url').describe(
        'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
      ),
      'subject?': type('string').describe(
        'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      ),
      'audience?': type('string').describe(
        'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
      ),
      'customClaimRules?': type({ '[string]': 'string' }).describe(
        'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      ),
    }),
  )
  .output(KeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetKeysKeyId = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/keys/{keyId}',
    tags: ['Keys'],
    summary: 'Get key',
    description:
      'Returns a JSON object with information about a specific api access token, OAuth client, federated identity, or auth key, such as its creation and expiration dates and its capabilities.\n\nOAuth Scope: `api_access_tokens:read` grants access to personal API access tokens.\n\nOAuth Scope: `auth_keys:read` grants access to machine auth keys.\n\nOAuth Scope: `oauth_keys:read` grants access to OAuth clients and OAuth tokens.\n\nOAuth Scope: `federated_keys:read` grants access to federated identities.\n',
    successDescription:
      'Successful operation.\n\nResponse for a revoked (deleted) or expired key will have an `invalid` field set to true.\n',
  })
  .input(type({ tailnet: type('string'), keyId: type('string') }))
  .output(KeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTailnetTailnetKeysKeyId = os
  .route({
    method: 'PUT',
    path: '/tailnet/{tailnet}/keys/{keyId}',
    tags: ['Keys'],
    summary: 'Set key',
    description:
      'Set the configuration for an existing OAuth client or federated identity.\n\nOAuth Scope: `oauth_keys` grants access to OAuth clients.\n\nOAuth Scope: `federated_keys` grants access to federated identities.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      keyId: type('string'),
      'keyType?': type("'client' | 'federated'").describe('The type of the key being updated.\n'),
      'description?': type('string').describe(
        'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
      ),
      'scopes?': type('string[]').describe(
        'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
      ),
      'tags?': type('string[]').describe(
        'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
      ),
      'issuer?': type('string.url').describe(
        'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
      ),
      'subject?': type('string').describe(
        'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      ),
      'audience?': type('string').describe(
        'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
      ),
      'customClaimRules?': type({ '[string]': 'string' }).describe(
        'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      ),
    }),
  )
  .output(KeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTailnetTailnetKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/tailnet/{tailnet}/keys/{keyId}',
    tags: ['Keys'],
    summary: 'Delete key',
    description:
      'Deletes a specific api access token or auth key.\n\nOAuth Scope: `api_access_tokens` grants access to personal API access tokens.\n\nOAuth Scope: `auth_keys` grants access to machine auth keys.\n\nOAuth Scope: `oauth_keys` grants access to OAuth clients and OAuth tokens.\n\nOAuth Scope: `federated_keys` grants access to federated identities.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string'), keyId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetAcl = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/acl',
    tags: ['PolicyFile'],
    summary: 'Get policy file',
    description:
      'Retrieves the current policy file for the given tailnet; \nthis includes the ACL along with the rules and tests that have been defined.\n\nThis method can return the policy file as JSON or HuJSON, depending on the Accept header.\nThe response also includes an `ETag` header, which can be optionally included when [setting the policy file](#tag/policyfile/post/tailnet/{tailnet}/acl) to avoid missed updates.\n\nLearn more about [policy file ACL syntax](https://tailscale.com/docs/reference/syntax/policy-file).\n\nOAuth Scope: `policy_file:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      'details?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetAcl = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/acl',
    tags: ['PolicyFile'],
    summary: 'Set policy file',
    description:
      'Sets the ACL for the given tailnet. HuJSON and JSON are both accepted inputs.\nAn `If-Match` header can be set to avoid missed updates.\n\nOn success, returns the updated ACL in JSON or HuJSON according to the `Accept` header.\nOtherwise, errors are returned for incorrectly defined ACLs, ACLs with failing tests on attempted updates, and mismatched `If-Match` header and `ETag`.\n\nLearn more about [policy file ACL syntax](https://tailscale.com/docs/reference/syntax/policy-file).\n\nOAuth Scope: `policy_file`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetAclPreview = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/acl/preview',
    tags: ['PolicyFile'],
    summary: 'Preview rule matches',
    description:
      'When given a user or IP port to match against,\nreturns the tailnet policy rules that apply to that resource,\nwithout saving the policy file to the server.\n',
    successDescription: 'The list of rules that apply to the resource.',
  })
  .input(
    type({ tailnet: type('string'), type: type("'user' | 'ipport'"), previewFor: type('string') }),
  )
  .output(
    type({
      matches: type(
        type({
          users: type('string[]').describe('Source entities affected by the rule.\n'),
          ports: type('string[]').describe('Destinations that can be accessed.\n'),
          lineNumber: type('number.integer').describe("The rule's location in the policy file.\n"),
        }),
      ).array(),
      type: type('string').describe('Echoes the `type` provided in the request.\n'),
      previewFor: type('string').describe('Echoes the `previewFor` provided in the request.\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetAclValidate = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/acl/validate',
    tags: ['PolicyFile'],
    summary: 'Validate and test policy file',
    description:
      "This endpoint works in one of two modes, neither of which modifies your current tailnet policy file:\n\n- Run ACL tests: When the request body contains ACL tests as a JSON array,\n  Tailscale runs ACL tests against the tailnet's current policy file.\n  Learn more about [ACL tests](https://tailscale.com/docs/reference/syntax/policy-file#tests).\n- Validate a new policy file: When the request body is a JSON object,\n  Tailscale interprets the body as a hypothetical new tailnet policy file with new ACLs,\n  including any new rules and tests.\n  It validates that the policy file is parsable and runs tests to validate the existing rules.\n\nIn either case, this method does not modify the tailnet policy file in any way.\n\nOAuth Scope: `policy_file:read`.\n",
    successDescription:
      'Validation or tests have run. An empty response body implies passing validation or tests.',
  })
  .input(type({ tailnet: type('string') }))
  .output(type({ 'message?': 'string', 'data?': type(type({})).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetPostureIntegrations = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/posture/integrations',
    tags: ['DevicePosture'],
    summary: 'List all posture integrations',
    description:
      'List all of the posture integrations for a tailnet.\n\nOAuth Scope: `feature_settings:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(
    type({
      'integrations?': type(PostureIntegrationSchema)
        .array()
        .describe('List of PostureIntegrations.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetPostureIntegrations = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/posture/integrations',
    tags: ['DevicePosture'],
    summary: 'Create a posture integration',
    description:
      'Create a posture integration, returning the resulting [PostureIntegration](#model/postureintegration).\n\nMust include `provider` and `clientSecret`.\n\nCurrently, only one integration for each provider is supported.\n\nOAuth Scope: `feature_settings`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      'provider?': type(
        "'falcon' | 'intune' | 'jamfpro' | 'kandji' | 'kolide' | 'sentinelone'",
      ).describe(
        'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
      ),
      'cloudId?': type('string').describe(
        "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
      ),
      'clientId?': type('string').describe(
        "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
      ),
      'tenantId?': type('string').describe(
        'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
      ),
      'clientSecret?': type('string').describe(
        'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
      ),
      'id?': type('string').describe(
        'A unique identifier for the integration (generated by the system).',
      ),
      'configUpdated?': type('string').describe(
        'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
      ),
      'status?': type({
        'lastSync?': type('string').describe(
          'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
        ),
        'error?': type('string').describe(
          'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
        ),
        'providerHostCount?': type('number.integer').describe(
          'The number of devices known to the provider.',
        ),
        'matchedCount?': type('number.integer').describe(
          'The number of Tailscale nodes that were matched with provider.',
        ),
        'possibleMatchedCount?': type('number.integer').describe(
          'The number of Tailscale nodes with identifiers for matching.',
        ),
      }).describe('Most recent status for this integration.'),
    }),
  )
  .output(PostureIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetUsers = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/users',
    tags: ['Users'],
    summary: 'List users',
    description: 'List all users of a tailnet.\n\nOAuth Scope: `users:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      'type?': type("'member' | 'shared' | 'all'"),
      'role?': type(
        "'owner' | 'member' | 'admin' | 'it-admin' | 'network-admin' | 'billing-admin' | 'auditor' | 'all'",
      ),
    }),
  )
  .output(type({ 'users?': type(UserSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetContacts = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/contacts',
    tags: ['Contacts'],
    summary: 'Get contacts',
    description:
      "Retrieve the tailnet's current contacts.\n\nOAuth Scope: `account_settings:read`.\n",
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(
    type({ 'account?': ContactSchema, 'support?': ContactSchema, 'security?': ContactSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTailnetTailnetContactsContactType = os
  .route({
    method: 'PATCH',
    path: '/tailnet/{tailnet}/contacts/{contactType}',
    tags: ['Contacts'],
    summary: 'Update contact',
    description:
      'Update the preferences for this type of contact. If the email address has changed, the system will send a verification email to confirm the change.\n\nOAuth Scope: `account_settings`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      contactType: type("'account' | 'support' | 'security'"),
      email: type('string').describe("The contact's email address."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetContactsContactTypeResendVerificationEmail = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/contacts/{contactType}/resend-verification-email',
    tags: ['Contacts'],
    summary: 'Resend verification email',
    description:
      'Resends the verification email for this contact, if and only if verification is still pending.\n\nOAuth Scope: `account_settings`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string'), contactType: type("'account' | 'support' | 'security'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetWebhooks = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/webhooks',
    tags: ['Webhooks'],
    summary: 'List webhooks',
    description: 'List all webhooks for a tailnet.\n\nOAuth Scope: `webhooks:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(type({ 'webhooks?': type(WebhookSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetWebhooks = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/webhooks',
    tags: ['Webhooks'],
    summary: 'Create a webhook',
    description: 'Create a webhook within a tailnet.\n\nOAuth Scope: `webhooks`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      endpointUrl: type('string').describe(
        'The endpoint that events are sent to from Tailscale via POST requests.\n',
      ),
      'providerType?': ProviderTypeSchema,
      subscriptions: SubscriptionsSchema,
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetSettings = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/settings',
    tags: ['TailnetSettings'],
    summary: 'Get tailnet settings',
    description:
      'Retrieve the settings for a specific tailnet.\n\nOAuth Scope: `feature_settings:read` - required to view all settings except those governed by the below scopes.\n\nOAuth Scope: `logs:network:read` - required to view the `networkFlowLoggingOn` setting.\n\nOAuth Scope: `networking_settings:read` - required to view the `httpsEnabled` setting.\n\nOAuth Scope: `policy_file:read` - required to view the `aclsExternallyManagedOn` & `aclsExternalLink` settings.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(TailnetSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTailnetTailnetSettings = os
  .route({
    method: 'PATCH',
    path: '/tailnet/{tailnet}/settings',
    tags: ['TailnetSettings'],
    summary: 'Update tailnet settings',
    description:
      'Update the settings for a specific tailnet.\n\nOAuth Scope: `feature_settings` - required to update all settings except those governed by the below scopes.\n\nOAuth Scope: `logs:network` - required to update the `networkFlowLoggingOn` setting.\n\nOAuth Scope: `networking_settings` - required to update the `httpsEnabled` setting.\n\nOAuth Scope: `policy_file` - required to update the `aclsExternallyManagedOn` & `aclsExternalLink` settings.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      'aclsExternallyManagedOn?': type('boolean | null').describe(
        'Prevents users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.\n',
      ),
      'aclsExternalLink?': type('string.url').describe(
        'Link to the external tailnet policy definition or management solution for this tailnet.\n',
      ),
      'adminConsoleSessionTimeoutMinutes?': type(
        'number.integer >= 0 & number.integer <= 43200',
      ).describe(
        'The [admin console session timeout](/docs/account/admin-console-session-timeout) for members of this tailnet.\nSetting it to 0 disables the timeout.\n',
      ),
      'devicesApprovalOn?': type('boolean | null').describe(
        'Whether [device approval](/docs/features/access-control/device-management/device-approval) is enabled for the tailnet.\n',
      ),
      'devicesAutoUpdatesOn?': type('boolean | null').describe(
        'Whether [auto updates](/docs/features/client/update#auto-updates) are enabled for devices that belong to this tailnet.\n',
      ),
      'devicesKeyDurationDays?': type('number.integer >= 1 & number.integer <= 180').describe(
        'The [key expiry](/docs/features/access-control/key-expiry) duration for devices on this tailnet.\n',
      ),
      'usersApprovalOn?': type('boolean | null').describe(
        'Whether [user approval](/docs/features/access-control/user-approval) is enabled for this tailnet.\n',
      ),
      'usersRoleAllowedToJoinExternalTailnets?': type("'none' | 'admin' | 'member'").describe(
        'Which user roles are allowed to [join external tailnets](/docs/features/sharing/how-to/invite-any-user).\n',
      ),
      'networkFlowLoggingOn?': type('boolean | null').describe(
        'Whether [network flog logs](/docs/features/logging/network-flow-logs) are enabled for the tailnet.\n',
      ),
      'regionalRoutingOn?': type('boolean | null').describe(
        'Whether [regional routing](/docs/features/route-selection#regional-routing) is enabled for the tailnet.\nA PATCH request should prefer setting `routeSelection`.\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
      ),
      'routeSelection?': type(
        "'active-passive-failover' | 'regional-routing' | 'regional-routing-failover' | 'magicroute'",
      ).describe(
        'The [route selection](/docs/features/route-selection) algorithm used by the tailnet:\n* `active-passive-failover` - Active-passive failover (formerly known as "Failover")\n* `regional-routing` - Regional routing\n* `regional-routing-failover` - Regional routing with in-region failover\n* `magicroute` - MagicRoute\n\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
      ),
      'postureIdentityCollectionOn?': type('boolean | null').describe(
        'Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.\n',
      ),
      'httpsEnabled?': type('boolean | null').describe(
        'Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.\n',
      ),
    }),
  )
  .output(TailnetSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetServices = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/services',
    tags: ['Services'],
    summary: 'List all Services',
    description:
      'List all Services configured for the tailnet. This includes all Services in the "advertised"\ntab of the Services page in the Tailscale admin console.\n\nOAuth Scope: `services:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(type({ 'vipServices?': type(VIPServiceInfoSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetServicesServiceName = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/services/{serviceName}',
    tags: ['Services'],
    summary: 'Get a Service',
    description:
      'Retrieve the details for the specified Service.\n\nOAuth Scope: `services:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string'), serviceName: type('string') }))
  .output(VIPServiceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTailnetTailnetServicesServiceName = os
  .route({
    method: 'PUT',
    path: '/tailnet/{tailnet}/services/{serviceName}',
    tags: ['Services'],
    summary: 'Update a Service',
    description:
      'Update or create the specified Service. If the Service does not exist, it will\ncreate a Service with the provided details. When creating a new Service, the name\nin the request body must match the serviceName path parameter. When updating an existing\nService, the path parameter is the current name of the Service, and the name in the request\nbody can be used to rename the Service.\n\nOAuth Scope: `services`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string'), serviceName: type('string') }))
  .output(VIPServiceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTailnetTailnetServicesServiceName = os
  .route({
    method: 'DELETE',
    path: '/tailnet/{tailnet}/services/{serviceName}',
    tags: ['Services'],
    summary: 'Delete a Service',
    description: 'Delete the specified Service from the tailnet.\n\nOAuth Scope: `services`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string'), serviceName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetServicesServiceNameDevices = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/services/{serviceName}/devices',
    tags: ['Services'],
    summary: 'List devices hosting a Service',
    description:
      'List all devices that are hosting the specified Service.\n\nOAuth Scope: `services`, `devices:core`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string'), serviceName: type('string') }))
  .output(type({ 'hosts?': type(ServiceHostInfoSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetServicesServiceNameDeviceDeviceIdApproved = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/services/{serviceName}/device/{deviceId}/approved',
    tags: ['Services'],
    summary: 'Get approval status of Service on a device',
    description:
      'Retrieve the approval status of the specified Service on a specific device.\n\nOAuth Scope: `services`, `devices:core`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string'), serviceName: type('string'), deviceId: type('string') }))
  .output(VIPServiceApprovalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetServicesServiceNameDeviceDeviceIdApproved = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/services/{serviceName}/device/{deviceId}/approved',
    tags: ['Services'],
    summary: 'Update approval status of Service on a device',
    description:
      'Update the approval status of the specified Service on a specific device.\n\nOAuth Scope: `services`, `devices:core`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      serviceName: type('string'),
      deviceId: type('string'),
      'approved?': type('boolean').describe(
        'Indicates whether to approve or revoke approval for the Service on the device.\n',
      ),
    }),
  )
  .output(VIPServiceApprovalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetOauthApps = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/oauth-apps',
    tags: ['OAuthApps'],
    summary: 'List OAuth apps',
    description: 'List all OAuth apps for a tailnet.\n\nOAuth Scope: `oauth_apps:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string') }))
  .output(type({ 'oauthApps?': type(OAuthAppSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTailnetTailnetOauthApps = os
  .route({
    method: 'POST',
    path: '/tailnet/{tailnet}/oauth-apps',
    tags: ['OAuthApps'],
    summary: 'Create an OAuth app',
    description:
      'Create an OAuth app within a tailnet.\n\nThe generated client secret is returned only in this response and cannot be retrieved later, so be sure to record it.\n\nOAuth Scope: `oauth_apps`.  If you include `allowedNodeAttributes` in the request body, you must also have `devices:posture_attributes`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      name: NameSchema,
      'description?': DescriptionSchema,
      redirectURIs: RedirectURIsSchema,
      scopes: ScopesSchema,
      'allowedNodeAttributes?': AllowedNodeAttributesSchema,
    }),
  )
  .output(OAuthAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTailnetTailnetOauthAppsAppId = os
  .route({
    method: 'GET',
    path: '/tailnet/{tailnet}/oauth-apps/{appId}',
    tags: ['OAuthApps'],
    summary: 'Get OAuth app',
    description: 'Retrieve a specific OAuth app.\n\nOAuth Scope: `oauth_apps:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string'), appId: type('string') }))
  .output(OAuthAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTailnetTailnetOauthAppsAppId = os
  .route({
    method: 'PUT',
    path: '/tailnet/{tailnet}/oauth-apps/{appId}',
    tags: ['OAuthApps'],
    summary: 'Update OAuth app',
    description:
      'Update a specific OAuth app.\n\nThe client secret is not regenerated and is not returned in this response.\n\nOAuth Scope: `oauth_apps`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    type({
      tailnet: type('string'),
      appId: type('string'),
      name: NameSchema,
      'description?': DescriptionSchema,
      redirectURIs: RedirectURIsSchema,
      scopes: ScopesSchema,
      'allowedNodeAttributes?': AllowedNodeAttributesSchema,
    }),
  )
  .output(OAuthAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTailnetTailnetOauthAppsAppId = os
  .route({
    method: 'DELETE',
    path: '/tailnet/{tailnet}/oauth-apps/{appId}',
    tags: ['OAuthApps'],
    summary: 'Delete OAuth app',
    description: 'Delete a specific OAuth app.\n\nOAuth Scope: `oauth_apps`.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ tailnet: type('string'), appId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
