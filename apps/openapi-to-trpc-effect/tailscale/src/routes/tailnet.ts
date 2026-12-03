import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  VIPServiceInfoPutSchema,
  VIPServiceInfoSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const tailnetRouter = t.router({
  getTailnetTailnetDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          fields: Schema.optionalKey(
            Schema.Literals(['all', 'default']).annotate({ jsonSchemaExamples: ['all'] }),
          ),
          '<field>=<value> filters': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ devices: Schema.optionalKey(Schema.Array(DeviceSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetDeviceAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          nodes: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.Struct({
                    value: Schema.Union([Schema.String, Schema.Number, Schema.Boolean]).annotate({
                      description: 'Attribute value.\n',
                    }),
                    expiry: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
                      }),
                    ),
                  }),
                  Schema.Null,
                ]).annotate({
                  description:
                    'Attribute configuration with value and optional expiry, or `null` to delete the attribute.\n',
                }),
              ).annotate({
                description:
                  'A mapping of attribute name → attribute configuration for this device.\n',
              }),
            ).annotate({ description: 'A mapping of deviceId → posture attributes.\n' }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Null))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetUserInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(UserInviteSchema).annotate({
          jsonSchemaExamples: [
            [
              {
                id: '29214',
                role: 'admin',
                tailnetId: 12345,
                inviterId: 34567,
                email: 'user@example.com',
                lastEmailSentAt: '2024-05-09T16:23:26.91778771Z',
                inviteUrl: 'https://login.tailscale.com/uinv/<code>',
              },
              {
                id: '29215',
                role: 'admin',
                tailnetId: 12345,
                inviterId: 34567,
                email: 'someoneelse@example.com',
                lastEmailSentAt: '2024-05-09T17:23:30.91778771Z',
                inviteUrl: 'https://login.tailscale.com/uinv/<code>',
              },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetUserInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          body: Schema.Array(
            Schema.Struct({
              role: Schema.Literals([
                'member',
                'admin',
                'it-admin',
                'network-admin',
                'billing-admin',
                'auditor',
              ])
                .pipe(Schema.withDecodingDefault(Effect.succeed('member')))
                .annotate({
                  description: 'Optionally specifies a user role to assign the invited user.\n',
                  jsonSchemaExamples: ['admin'],
                }),
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Optionally specifies the email to send the created invite.\nIf not set, the endpoint generates and returns an invite URL, but does not email it out.\n',
                  jsonSchemaExamples: ['user@example.com'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(UserInviteSchema).annotate({
          jsonSchemaExamples: [
            [
              {
                id: '29214',
                role: 'admin',
                tailnetId: 12345,
                inviterId: 34567,
                email: 'user@example.com',
                lastEmailSentAt: '2024-05-09T16:23:26.91778771Z',
                inviteUrl: 'https://login.tailscale.com/uinv/<code>',
              },
            ],
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          start: Schema.String.annotate({ jsonSchemaExamples: ['2023-12-19T16:39:57-08:00'] }),
          end: Schema.String.annotate({ jsonSchemaExamples: ['2023-12-22T02:15:23-08:00'] }),
          actor: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['uc4p8fRHvJ11DEVEL', '~bob']],
            }),
          ),
          target: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['mytarget1', 'sometarget2']],
            }),
          ),
          event: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]),
            ).annotate({ jsonSchemaExamples: [['USER.CREATE', 'NODE.CREATE']] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Version of audit logs response.',
              jsonSchemaExamples: ['1.1'],
            }),
          ),
          tailnet: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The tailnet on which the logged configuration changes were made.',
              jsonSchemaExamples: ['example.com'],
            }),
          ),
          logs: Schema.optionalKey(
            Schema.Array(ConfigurationAuditLogSchema).annotate({
              description: 'Matching log entries, ordered chronologically.',
            }),
          ),
        }).annotate({
          description:
            "A structured response for all of a Tailnet's audit logs over a period of time.",
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingNetwork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          start: Schema.String.annotate({ jsonSchemaExamples: ['2023-12-19T16:39:57-08:00'] }),
          end: Schema.String.annotate({ jsonSchemaExamples: ['2023-12-22T02:15:23-08:00'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          logs: Schema.optionalKey(
            Schema.Array(NetworkFlowLogSchema).annotate({
              description: 'Matching log entries, ordered chronologically.',
            }),
          ),
        }).annotate({
          description:
            "A structured response for all of a Tailnet's network flow logs over a period of time.",
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingLogTypeStreamStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          logType: LogTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogstreamEndpointPublishingStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingLogTypeStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          logType: LogTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogstreamEndpointConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetLoggingLogTypeStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          logType: LogTypeSchema,
          destinationType: Schema.optionalKey(
            Schema.Literals([
              'splunk',
              'elastic',
              'panther',
              'cribl',
              'crowdstrike',
              'datadog',
              'axiom',
              's3',
            ]).annotate({
              description: 'The type of system to which logs are being streamed.',
              jsonSchemaExamples: ['elastic'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL to which log streams are being posted. If the DestinationType is `s3`, the URL may be (and often is) empty to use the official Amazon S3 endpoint.',
              jsonSchemaExamples: ['http://100.71.134.73:80/config-log-datastream'],
            }),
          ),
          user: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The username with which log streams to this endpoint are authenticated.',
              jsonSchemaExamples: ['myusername'],
            }),
          ),
          uploadPeriodMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1440)).annotate({
              description:
                'An optional number of minutes to wait in between uploading new logs. If the quantity of logs does not fit within a single upload, multiple uploads will be made.',
              jsonSchemaExamples: [5],
            }),
          ),
          compressionFormat: Schema.optionalKey(
            Schema.Literals(['zstd', 'gzip', 'none']).annotate({
              description:
                'The compression algorithm with which to compress logs. `none` disables compression. Defaults to `none`.',
              jsonSchemaExamples: ['zstd'],
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The token/password with which log streams to this endpoint should be authenticated.',
              jsonSchemaExamples: ['mytoken'],
              writeOnly: true,
            }),
          ),
          s3Bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The S3 bucket name. Required if the destinationType is `s3`.',
              jsonSchemaExamples: ['mycompany-mybucket'],
            }),
          ),
          s3Region: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The region in which the S3 bucket is located. Required if the destinationType is `s3`.',
              jsonSchemaExamples: ['us-east-1'],
            }),
          ),
          s3KeyPrefix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional S3 key prefix to prepend to the auto-generated S3 key name.',
            }),
          ),
          s3AuthenticationType: Schema.optionalKey(
            Schema.Literals(['accesskey', 'rolearn']).annotate({
              description:
                'What type of authentication to use for S3. Required if the destinationType is `s3`. Tailscale recommends using `rolearn`. See [Amazon documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html).',
            }),
          ),
          s3AccessKeyId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The S3 access key ID. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
            }),
          ),
          s3SecretAccessKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The S3 secret access key. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
              writeOnly: true,
            }),
          ),
          s3RoleArn: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Role ARN that Tailscale should supply to AWS when authenticating using role-based authentication. Required if the destinationType is `s3` and `authenticationType` is `rolearn`.',
            }),
          ),
          s3ExternalId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The AWS external id that Tailscale supplies when authenticating using role-based authentication. Populated if the destinationType is `s3` and `authenticationType` is `rolearn`. This corresponds to the `externalId` field obtained from [tailnet/{tailnet}/aws-external-id](#tag/logging/POST/tailnet/{tailnet}/aws-external-id).',
              readOnly: true,
            }),
          ),
          gcsBucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The GCS bucket name. Required if the destinationType is `gcs`.',
            }),
          ),
          gcsKeyPrefix: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional GCS key prefix to append to the GCS bucket name.',
            }),
          ),
          gcsScopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The GCS scopes needed to be able to write to the GCS bucket.',
            }),
          ),
          gcsCredentials: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The JSON workload identity credentials from GCS needed for accessing the GCS account.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetLoggingLogTypeStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          logType: LogTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAwsExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          reusable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AwsExternalIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          id: Schema.String,
          roleArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ARN of the AWS IAM role to validate with this external ID.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsNameservers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'DNS nameservers.\n',
              jsonSchemaExamples: [['8.8.8.8', '1.2.3.4']],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsNameservers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          dns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'DNS nameservers.\n',
              jsonSchemaExamples: [['8.8.8.8', '1.2.3.4']],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'DNS nameservers.\n',
              jsonSchemaExamples: [['8.8.8.8', '1.2.3.4']],
            }),
          ),
          magicDNS: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether MagicDNS is active for this tailnet.\n',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsPreferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DnsPreferencesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsPreferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          magicDNS: Schema.Boolean.annotate({
            description: 'Whether MagicDNS is active for this tailnet.\n',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DnsPreferencesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsSearchpaths: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DnsSearchPathsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsSearchpaths: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          searchPaths: Schema.Array(Schema.String).annotate({
            description: 'The search domains for the given tailnet.\n',
            jsonSchemaExamples: [['user1.example.com', 'user2.example.com']],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DnsSearchPathsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsSplitDns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SplitDnsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetDnsSplitDns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          body: SplitDnsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SplitDnsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetDnsSplitDns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          body: SplitDnsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SplitDnsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DnsConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          nameservers: Schema.optionalKey(
            Schema.Array(DnsConfigurationResolverSchema).annotate({
              description:
                'Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.\n',
              jsonSchemaExamples: [
                [
                  { address: '8.8.8.8', useWithExitNode: true },
                  { address: '1.1.1.1', useWithExitNode: false },
                ],
              ],
            }),
          ),
          splitDNS: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.NullOr(Schema.Array(DnsConfigurationResolverSchema)),
            ).annotate({
              description:
                'Map of DNS name suffixes (domains) to lists of resolvers for Split DNS and advanced routing overlays.\n',
              jsonSchemaExamples: [
                {
                  'corp.example.com': [
                    { address: '10.0.0.53', useWithExitNode: true },
                    { address: '10.0.1.53', useWithExitNode: true },
                  ],
                  'other.internal': [{ address: '10.0.2.53', useWithExitNode: false }],
                },
              ],
            }),
          ),
          searchPaths: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Search domain paths to apply.\n',
              jsonSchemaExamples: [['user1.example.com', 'user2.example.com']],
            }),
          ),
          preferences: Schema.optionalKey(DnsConfigurationPreferencesSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DnsConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          all: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keys: Schema.optionalKey(
            Schema.Array(KeySchema).annotate({
              description: 'A list of the active keys.',
              jsonSchemaExamples: [
                [
                  {
                    id: 'XXXX14CNTRL',
                    keyType: 'client',
                    created: '2021-12-09T23:22:39Z',
                    scopes: ['all'],
                    description: 'test key',
                    userId: 'uscwcTtzzo11DEVEL',
                  },
                  {
                    id: 'XXXXZ3CNTRL',
                    keyType: 'api',
                    expirySeconds: 7776000,
                    created: '2021-12-09T23:22:39Z',
                    expires: '2022-03-09T23:22:39Z',
                    scopes: ['all'],
                    description: 'production key',
                    userId: 'uscwcTtzzo11DEVEL',
                  },
                  {
                    id: 'XXXX43CNTRL',
                    keyType: 'auth',
                    expirySeconds: 7776000,
                    created: '2021-12-09T23:22:39Z',
                    expires: '2022-03-09T23:22:39Z',
                    capabilities: {
                      devices: {
                        create: {
                          reusable: true,
                          ephemeral: false,
                          preauthorized: true,
                          tags: ['tag:example'],
                        },
                      },
                    },
                    description: 'dev access',
                    userId: 'uscwcTtzzo11DEVEL',
                  },
                ],
              ],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          keyType: Schema.optionalKey(
            Schema.Literals(['auth', 'client', 'federated']).annotate({
              description: 'The type of key to create. Defaults to "auth" if omitted.\n',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
              jsonSchemaExamples: ['dev access'],
            }),
          ),
          capabilities: Schema.optionalKey(KeyCapabilitiesSchema),
          expirySeconds: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
                jsonSchemaExamples: [86400],
              }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
              jsonSchemaExamples: [['all:read']],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
              jsonSchemaExamples: [['tag:example']],
            }),
          ),
          issuer: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: ['https://example.com'],
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: ['my-example-subject-*'],
            }),
          ),
          audience: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
            }),
          ),
          customClaimRules: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: [
                {
                  exampleAdditionalClaim: 'valueToMatch',
                  otherAdditionalClaim: 'valueWithWildcard*',
                },
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          keyId: Schema.String.annotate({ jsonSchemaExamples: ['k123456CNTRL'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          keyId: Schema.String.annotate({ jsonSchemaExamples: ['k123456CNTRL'] }),
          keyType: Schema.optionalKey(
            Schema.Literals(['client', 'federated']).annotate({
              description: 'The type of the key being updated.\n',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
              jsonSchemaExamples: ['dev access'],
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
              jsonSchemaExamples: [['all:read']],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
              jsonSchemaExamples: [['tag:example']],
            }),
          ),
          issuer: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: ['https://example.com'],
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: ['my-example-subject-*'],
            }),
          ),
          audience: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
            }),
          ),
          customClaimRules: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
              jsonSchemaExamples: [
                {
                  exampleAdditionalClaim: 'valueToMatch',
                  otherAdditionalClaim: 'valueWithWildcard*',
                },
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          keyId: Schema.String.annotate({ jsonSchemaExamples: ['k123456CNTRL'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          details: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAclPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          type: Schema.Literals(['user', 'ipport']).annotate({ jsonSchemaExamples: ['user'] }),
          previewFor: Schema.String.annotate({ jsonSchemaExamples: ['10.0.0.1:80'] }),
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          matches: Schema.Array(
            Schema.Struct({
              users: Schema.Array(Schema.String).annotate({
                description: 'Source entities affected by the rule.\n',
                jsonSchemaExamples: [['*']],
              }),
              ports: Schema.Array(Schema.String).annotate({
                description: 'Destinations that can be accessed.\n',
                jsonSchemaExamples: [['*.*']],
              }),
              lineNumber: Schema.Number.check(Schema.isInt()).annotate({
                description: "The rule's location in the policy file.\n",
                jsonSchemaExamples: [19],
              }),
            }),
          ),
          type: Schema.String.annotate({
            description: 'Echoes the `type` provided in the request.\n',
            jsonSchemaExamples: ['user'],
          }),
          previewFor: Schema.String.annotate({
            description: 'Echoes the `previewFor` provided in the request.\n',
            jsonSchemaExamples: ['user1@example.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAclValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          body: Schema.Union([
            Schema.Array(
              Schema.Struct({
                src: Schema.String.annotate({
                  description:
                    "Specifies the user identity to test, which can be \na [user's email address](https://tailscale.com/docs/reference/syntax/policy-file#reference-users),\na [group](https://tailscale.com/docs/reference/syntax/policy-file#groups),\na [tag](https://tailscale.com/docs/features/tags),\nor a [host](https://tailscale.com/docs/reference/syntax/policy-file#hosts) that maps to an IP address.\nThe test case runs from the perspective of a device authenticated with the provided identity.\n",
                  jsonSchemaExamples: ['dave@example.com'],
                }),
                srcPostureAttrs: Schema.optionalKey(
                  Schema.Record(
                    Schema.String,
                    Schema.Union([Schema.String, Schema.Number, Schema.Boolean]),
                  ).annotate({
                    description:
                      'Specifies the [device posture attributes](https://tailscale.com/docs/reference/syntax/policy-file#proto-1)\nas key-value pairs to use when evaluating posture conditions in access rules.\nYou only need to use this field if the access rules contain \n[device posture conditions](https://tailscale.com/docs/features/device-posture#device-posture-conditions).\n',
                    jsonSchemaExamples: [{ 'node:os': 'windows' }],
                  }),
                ),
                proto: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Specifies the IP protocol for `accept` and `deny` rules,\nsimilar to the `proto` field in [ACL rules](https://tailscale.com/docs/reference/syntax/policy-file#acls).\nWhen omitted, the test checks for either TCP or UDP access.\n',
                    jsonSchemaExamples: ['tcp'],
                  }),
                ),
                accept: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Specifies destinations to accept. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, an `accept` destination cannot be `tags:*`.\n',
                  }),
                ),
                deny: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Specifies destinations to deny. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, a `deny` destination cannot be `tags:*`.\n',
                  }),
                ),
              }),
            ).annotate({ description: 'Array of ACL tests.\n' }),
            Schema.String.annotate({
              description: 'The JSON representation of the policy file.\n',
            }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test(s) failed'] }),
          ),
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              jsonSchemaExamples: [
                [
                  {
                    user: 'user1@example.com',
                    errors: ['address "2.2.2.2:22": want: Drop, got: Accept'],
                  },
                ],
              ],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetPostureIntegrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrations: Schema.optionalKey(
            Schema.Array(PostureIntegrationSchema).annotate({
              description: 'List of PostureIntegrations.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetPostureIntegrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          provider: Schema.optionalKey(
            Schema.Literals([
              'falcon',
              'intune',
              'jamfpro',
              'kandji',
              'kolide',
              'sentinelone',
            ]).annotate({
              description:
                'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
              jsonSchemaExamples: ['falcon'],
            }),
          ),
          cloudId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
              jsonSchemaExamples: ['us-1'],
            }),
          ),
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
              jsonSchemaExamples: ['us-1'],
            }),
          ),
          tenantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
              jsonSchemaExamples: ['d1ae389b-5207-43a2-afca-2de6b03ac7e3'],
            }),
          ),
          clientSecret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
              jsonSchemaExamples: ['as32598d#@%asdf'],
              writeOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique identifier for the integration (generated by the system).',
              jsonSchemaExamples: ['pcBEPQVMpki7DEVEL'],
              readOnly: true,
            }),
          ),
          configUpdated: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
              jsonSchemaExamples: ['2024-06-18T13:43:43.239839Z'],
              readOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.Struct({
              lastSync: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
                  jsonSchemaExamples: ['2024-06-18T08:44:33.872282-05:00'],
                }),
              ),
              error: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
                  jsonSchemaExamples: [
                    "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
                  ],
                }),
              ),
              providerHostCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of devices known to the provider.',
                  jsonSchemaExamples: [98],
                }),
              ),
              matchedCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of Tailscale nodes that were matched with provider.',
                  jsonSchemaExamples: [11],
                }),
              ),
              possibleMatchedCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of Tailscale nodes with identifiers for matching.',
                  jsonSchemaExamples: [16],
                }),
              ),
            }).annotate({
              description: 'Most recent status for this integration.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostureIntegrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          type: Schema.Literals(['member', 'shared', 'all'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('member')))
            .annotate({ jsonSchemaExamples: ['member'] }),
          role: Schema.Literals([
            'owner',
            'member',
            'admin',
            'it-admin',
            'network-admin',
            'billing-admin',
            'auditor',
            'all',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
            .annotate({ jsonSchemaExamples: ['all'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ users: Schema.optionalKey(Schema.Array(UserSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(ContactSchema),
          support: Schema.optionalKey(ContactSchema),
          security: Schema.optionalKey(ContactSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetContactsContactType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          contactType: Schema.Literals(['account', 'support', 'security']).annotate({
            jsonSchemaExamples: ['account'],
          }),
          email: Schema.String.annotate({
            description: "The contact's email address.",
            jsonSchemaExamples: ['newuser@example.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetContactsContactTypeResendVerificationEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          contactType: Schema.Literals(['account', 'support', 'security']).annotate({
            jsonSchemaExamples: ['account'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhooks: Schema.optionalKey(Schema.Array(WebhookSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          endpointUrl: Schema.String.annotate({
            description: 'The endpoint that events are sent to from Tailscale via POST requests.\n',
            jsonSchemaExamples: ['https://example.com/endpoint'],
          }),
          providerType: Schema.optionalKey(ProviderTypeSchema),
          subscriptions: SubscriptionsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TailnetSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          aclsExternallyManagedOn: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Prevents users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.\n',
              jsonSchemaExamples: [false],
            }),
          ),
          aclsExternalLink: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Link to the external tailnet policy definition or management solution for this tailnet.\n',
              jsonSchemaExamples: ['https://github.com/example/tailnet-policy'],
            }),
          ),
          adminConsoleSessionTimeoutMinutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(43200),
            ).annotate({
              description:
                'The [admin console session timeout](/docs/account/admin-console-session-timeout) for members of this tailnet.\nSetting it to 0 disables the timeout.\n',
              jsonSchemaExamples: [180],
            }),
          ),
          devicesApprovalOn: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether [device approval](/docs/features/access-control/device-management/device-approval) is enabled for the tailnet.\n',
              jsonSchemaExamples: [false],
            }),
          ),
          devicesAutoUpdatesOn: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether [auto updates](/docs/features/client/update#auto-updates) are enabled for devices that belong to this tailnet.\n',
              jsonSchemaExamples: [false],
            }),
          ),
          devicesKeyDurationDays: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(180),
            ).annotate({
              description:
                'The [key expiry](/docs/features/access-control/key-expiry) duration for devices on this tailnet.\n',
              jsonSchemaExamples: [180],
            }),
          ),
          usersApprovalOn: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether [user approval](/docs/features/access-control/user-approval) is enabled for this tailnet.\n',
              jsonSchemaExamples: [true],
            }),
          ),
          usersRoleAllowedToJoinExternalTailnets: Schema.optionalKey(
            Schema.Literals(['none', 'admin', 'member']).annotate({
              description:
                'Which user roles are allowed to [join external tailnets](/docs/features/sharing/how-to/invite-any-user).\n',
              jsonSchemaExamples: ['admin'],
            }),
          ),
          networkFlowLoggingOn: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether [network flog logs](/docs/features/logging/network-flow-logs) are enabled for the tailnet.\n',
              jsonSchemaExamples: [false],
            }),
          ),
          regionalRoutingOn: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether [regional routing](/docs/features/route-selection#regional-routing) is enabled for the tailnet.\nA PATCH request should prefer setting `routeSelection`.\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
              jsonSchemaExamples: [false],
              readOnly: true,
            }),
          ),
          routeSelection: Schema.optionalKey(
            Schema.Literals([
              'active-passive-failover',
              'regional-routing',
              'regional-routing-failover',
              'magicroute',
            ]).annotate({
              description:
                'The [route selection](/docs/features/route-selection) algorithm used by the tailnet:\n* `active-passive-failover` - Active-passive failover (formerly known as "Failover")\n* `regional-routing` - Regional routing\n* `regional-routing-failover` - Regional routing with in-region failover\n* `magicroute` - MagicRoute\n\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
              jsonSchemaExamples: ['active-passive-failover'],
            }),
          ),
          postureIdentityCollectionOn: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.\n',
              jsonSchemaExamples: [false],
            }),
          ),
          httpsEnabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.\n',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TailnetSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ vipServices: Schema.optionalKey(Schema.Array(VIPServiceInfoSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServicesServiceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VIPServiceInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetServicesServiceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
          body: VIPServiceInfoPutSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VIPServiceInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetServicesServiceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServicesServiceNameDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ hosts: Schema.optionalKey(Schema.Array(ServiceHostInfoSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServicesServiceNameDeviceDeviceIdApproved: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
          deviceId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VIPServiceApprovalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetServicesServiceNameDeviceDeviceIdApproved: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          serviceName: Schema.String,
          deviceId: Schema.String,
          approved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether to approve or revoke approval for the Service on the device.\n',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VIPServiceApprovalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetOauthApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ oauthApps: Schema.optionalKey(Schema.Array(OAuthAppSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetOauthApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          name: NameSchema,
          description: Schema.optionalKey(DescriptionSchema),
          redirectURIs: RedirectURIsSchema,
          scopes: ScopesSchema,
          allowedNodeAttributes: Schema.optionalKey(AllowedNodeAttributesSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthAppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetOauthAppsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          appId: Schema.String.annotate({ jsonSchemaExamples: ['a123456CNTRL'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetOauthAppsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          appId: Schema.String.annotate({ jsonSchemaExamples: ['a123456CNTRL'] }),
          name: NameSchema,
          description: Schema.optionalKey(DescriptionSchema),
          redirectURIs: RedirectURIsSchema,
          scopes: ScopesSchema,
          allowedNodeAttributes: Schema.optionalKey(AllowedNodeAttributesSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OAuthAppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetOauthAppsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
          appId: Schema.String.annotate({ jsonSchemaExamples: ['a123456CNTRL'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
