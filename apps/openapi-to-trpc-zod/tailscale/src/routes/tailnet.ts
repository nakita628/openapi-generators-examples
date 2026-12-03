import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        fields: z
          .enum(['all', 'default'])
          .meta({ examples: ['all'] })
          .exactOptional(),
        '<field>=<value> filters': z.string().exactOptional(),
      }),
    )
    .output(z.object({ devices: z.array(DeviceSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnet: t.procedure
    .input(z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetDeviceAttributes: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        nodes: z
          .record(
            z.string(),
            z
              .record(
                z.string(),
                z
                  .union([
                    z.object({
                      value: z
                        .union([z.string(), z.number(), z.boolean()])
                        .meta({ description: 'Attribute value.\n' }),
                      expiry: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
                        })
                        .exactOptional(),
                    }),
                    z.null(),
                  ])
                  .meta({
                    description:
                      'Attribute configuration with value and optional expiry, or `null` to delete the attribute.\n',
                  }),
              )
              .meta({
                description:
                  'A mapping of attribute name → attribute configuration for this device.\n',
              }),
          )
          .meta({ description: 'A mapping of deviceId → posture attributes.\n' })
          .exactOptional(),
        comment: z
          .string()
          .max(200)
          .meta({
            description:
              'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
          })
          .exactOptional(),
      }),
    )
    .output(z.null())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetUserInvites: t.procedure
    .input(z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }))
    .output(
      z.array(UserInviteSchema).meta({
        examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetUserInvites: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        body: z.array(
          z.object({
            role: z
              .enum(['member', 'admin', 'it-admin', 'network-admin', 'billing-admin', 'auditor'])
              .default('member')
              .meta({
                description: 'Optionally specifies a user role to assign the invited user.\n',
                examples: ['admin'],
              })
              .exactOptional(),
            email: z
              .string()
              .meta({
                description:
                  'Optionally specifies the email to send the created invite.\nIf not set, the endpoint generates and returns an invite URL, but does not email it out.\n',
                examples: ['user@example.com'],
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(
      z
        .array(UserInviteSchema)
        .meta({
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingConfiguration: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        start: z.string().meta({ examples: ['2023-12-19T16:39:57-08:00'] }),
        end: z.string().meta({ examples: ['2023-12-22T02:15:23-08:00'] }),
        actor: z
          .array(z.string())
          .meta({ examples: [['uc4p8fRHvJ11DEVEL', '~bob']] })
          .exactOptional(),
        target: z
          .array(z.string())
          .meta({ examples: [['mytarget1', 'sometarget2']] })
          .exactOptional(),
        event: z
          .array(
            z.enum([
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
          )
          .meta({ examples: [['USER.CREATE', 'NODE.CREATE']] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          version: z
            .string()
            .meta({ description: 'Version of audit logs response.', examples: ['1.1'] })
            .exactOptional(),
          tailnet: z
            .string()
            .meta({
              description: 'The tailnet on which the logged configuration changes were made.',
              examples: ['example.com'],
            })
            .exactOptional(),
          logs: z
            .array(ConfigurationAuditLogSchema)
            .meta({ description: 'Matching log entries, ordered chronologically.' })
            .exactOptional(),
        })
        .meta({
          description:
            "A structured response for all of a Tailnet's audit logs over a period of time.",
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingNetwork: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        start: z.string().meta({ examples: ['2023-12-19T16:39:57-08:00'] }),
        end: z.string().meta({ examples: ['2023-12-22T02:15:23-08:00'] }),
      }),
    )
    .output(
      z
        .object({
          logs: z
            .array(NetworkFlowLogSchema)
            .meta({ description: 'Matching log entries, ordered chronologically.' })
            .exactOptional(),
        })
        .meta({
          description:
            "A structured response for all of a Tailnet's network flow logs over a period of time.",
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingLogTypeStreamStatus: t.procedure
    .input(
      z.object({ tailnet: z.string().meta({ examples: ['example.com'] }), logType: LogTypeSchema }),
    )
    .output(LogstreamEndpointPublishingStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingLogTypeStream: t.procedure
    .input(
      z.object({ tailnet: z.string().meta({ examples: ['example.com'] }), logType: LogTypeSchema }),
    )
    .output(LogstreamEndpointConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetLoggingLogTypeStream: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        logType: LogTypeSchema,
        destinationType: z
          .enum(['splunk', 'elastic', 'panther', 'cribl', 'crowdstrike', 'datadog', 'axiom', 's3'])
          .meta({
            description: 'The type of system to which logs are being streamed.',
            examples: ['elastic'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The URL to which log streams are being posted. If the DestinationType is `s3`, the URL may be (and often is) empty to use the official Amazon S3 endpoint.',
            examples: ['http://100.71.134.73:80/config-log-datastream'],
          })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description: 'The username with which log streams to this endpoint are authenticated.',
            examples: ['myusername'],
          })
          .exactOptional(),
        uploadPeriodMinutes: z
          .int()
          .max(1440)
          .meta({
            description:
              'An optional number of minutes to wait in between uploading new logs. If the quantity of logs does not fit within a single upload, multiple uploads will be made.',
            examples: [5],
          })
          .exactOptional(),
        compressionFormat: z
          .enum(['zstd', 'gzip', 'none'])
          .meta({
            description:
              'The compression algorithm with which to compress logs. `none` disables compression. Defaults to `none`.',
            examples: ['zstd'],
          })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'The token/password with which log streams to this endpoint should be authenticated.',
            examples: ['mytoken'],
            writeOnly: true,
          })
          .exactOptional(),
        s3Bucket: z
          .string()
          .meta({
            description: 'The S3 bucket name. Required if the destinationType is `s3`.',
            examples: ['mycompany-mybucket'],
          })
          .exactOptional(),
        s3Region: z
          .string()
          .meta({
            description:
              'The region in which the S3 bucket is located. Required if the destinationType is `s3`.',
            examples: ['us-east-1'],
          })
          .exactOptional(),
        s3KeyPrefix: z
          .string()
          .meta({
            description: 'An optional S3 key prefix to prepend to the auto-generated S3 key name.',
          })
          .exactOptional(),
        s3AuthenticationType: z
          .enum(['accesskey', 'rolearn'])
          .meta({
            description:
              'What type of authentication to use for S3. Required if the destinationType is `s3`. Tailscale recommends using `rolearn`. See [Amazon documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html).',
          })
          .exactOptional(),
        s3AccessKeyId: z
          .string()
          .meta({
            description:
              'The S3 access key ID. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
          })
          .exactOptional(),
        s3SecretAccessKey: z
          .string()
          .meta({
            description:
              'The S3 secret access key. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
            writeOnly: true,
          })
          .exactOptional(),
        s3RoleArn: z
          .string()
          .meta({
            description:
              'The Role ARN that Tailscale should supply to AWS when authenticating using role-based authentication. Required if the destinationType is `s3` and `authenticationType` is `rolearn`.',
          })
          .exactOptional(),
        s3ExternalId: z
          .string()
          .meta({
            description:
              'The AWS external id that Tailscale supplies when authenticating using role-based authentication. Populated if the destinationType is `s3` and `authenticationType` is `rolearn`. This corresponds to the `externalId` field obtained from [tailnet/{tailnet}/aws-external-id](#tag/logging/POST/tailnet/{tailnet}/aws-external-id).',
            readOnly: true,
          })
          .exactOptional(),
        gcsBucket: z
          .string()
          .meta({ description: 'The GCS bucket name. Required if the destinationType is `gcs`.' })
          .exactOptional(),
        gcsKeyPrefix: z
          .string()
          .meta({ description: 'An optional GCS key prefix to append to the GCS bucket name.' })
          .exactOptional(),
        gcsScopes: z
          .array(z.string())
          .meta({ description: 'The GCS scopes needed to be able to write to the GCS bucket.' })
          .exactOptional(),
        gcsCredentials: z
          .string()
          .meta({
            description:
              'The JSON workload identity credentials from GCS needed for accessing the GCS account.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetLoggingLogTypeStream: t.procedure
    .input(
      z.object({ tailnet: z.string().meta({ examples: ['example.com'] }), logType: LogTypeSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAwsExternalId: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        reusable: z
          .boolean()
          .meta({
            description:
              'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
          })
          .exactOptional(),
      }),
    )
    .output(AwsExternalIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicy: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        id: z.string(),
        roleArn: z
          .string()
          .meta({ description: 'ARN of the AWS IAM role to validate with this external ID.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsNameservers: t.procedure
    .input(z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }))
    .output(
      z.object({
        dns: z
          .array(z.string())
          .meta({ description: 'DNS nameservers.\n', examples: [['8.8.8.8', '1.2.3.4']] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsNameservers: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        dns: z
          .array(z.string())
          .meta({ description: 'DNS nameservers.\n', examples: [['8.8.8.8', '1.2.3.4']] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        dns: z
          .array(z.string())
          .meta({ description: 'DNS nameservers.\n', examples: [['8.8.8.8', '1.2.3.4']] })
          .exactOptional(),
        magicDNS: z
          .boolean()
          .meta({ description: 'Whether MagicDNS is active for this tailnet.\n', examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsPreferences: t.procedure
    .input(z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }))
    .output(DnsPreferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsPreferences: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        magicDNS: z
          .boolean()
          .meta({
            description: 'Whether MagicDNS is active for this tailnet.\n',
            examples: [true],
          }),
      }),
    )
    .output(DnsPreferencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsSearchpaths: t.procedure
    .input(z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }))
    .output(DnsSearchPathsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsSearchpaths: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        searchPaths: z
          .array(z.string())
          .meta({
            description: 'The search domains for the given tailnet.\n',
            examples: [['user1.example.com', 'user2.example.com']],
          }),
      }),
    )
    .output(DnsSearchPathsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsSplitDns: t.procedure
    .input(z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }))
    .output(SplitDnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetDnsSplitDns: t.procedure
    .input(
      z.object({ tailnet: z.string().meta({ examples: ['example.com'] }), body: SplitDnsSchema }),
    )
    .output(SplitDnsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetDnsSplitDns: t.procedure
    .input(
      z.object({ tailnet: z.string().meta({ examples: ['example.com'] }), body: SplitDnsSchema }),
    )
    .output(SplitDnsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsConfiguration: t.procedure
    .input(z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }))
    .output(DnsConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsConfiguration: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        nameservers: z
          .array(DnsConfigurationResolverSchema)
          .meta({
            description:
              'Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.\n',
            examples: [
              [
                { address: '8.8.8.8', useWithExitNode: true },
                { address: '1.1.1.1', useWithExitNode: false },
              ],
            ],
          })
          .exactOptional(),
        splitDNS: z
          .record(z.string(), z.array(DnsConfigurationResolverSchema).nullable())
          .meta({
            description:
              'Map of DNS name suffixes (domains) to lists of resolvers for Split DNS and advanced routing overlays.\n',
            examples: [
              {
                'corp.example.com': [
                  { address: '10.0.0.53', useWithExitNode: true },
                  { address: '10.0.1.53', useWithExitNode: true },
                ],
                'other.internal': [{ address: '10.0.2.53', useWithExitNode: false }],
              },
            ],
          })
          .exactOptional(),
        searchPaths: z
          .array(z.string())
          .meta({
            description: 'Search domain paths to apply.\n',
            examples: [['user1.example.com', 'user2.example.com']],
          })
          .exactOptional(),
        preferences: DnsConfigurationPreferencesSchema.exactOptional(),
      }),
    )
    .output(DnsConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetKeys: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        all: z.boolean().meta({ examples: [true] }),
      }),
    )
    .output(
      z.object({
        keys: z
          .array(KeySchema)
          .meta({
            description: 'A list of the active keys.',
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetKeys: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        keyType: z
          .enum(['auth', 'client', 'federated'])
          .meta({ description: 'The type of key to create. Defaults to "auth" if omitted.\n' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
            examples: ['dev access'],
          })
          .exactOptional(),
        capabilities: KeyCapabilitiesSchema.exactOptional(),
        expirySeconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
            examples: [86400],
          })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
            examples: [['all:read']],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
            examples: [['tag:example']],
          })
          .exactOptional(),
        issuer: z
          .url()
          .meta({
            description:
              'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
            examples: ['https://example.com'],
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({
            description:
              'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            examples: ['my-example-subject-*'],
          })
          .exactOptional(),
        audience: z
          .string()
          .meta({
            description:
              'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
            examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
          })
          .exactOptional(),
        customClaimRules: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            examples: [
              {
                exampleAdditionalClaim: 'valueToMatch',
                otherAdditionalClaim: 'valueWithWildcard*',
              },
            ],
          })
          .exactOptional(),
      }),
    )
    .output(KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetKeysKeyId: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        keyId: z.string().meta({ examples: ['k123456CNTRL'] }),
      }),
    )
    .output(KeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetKeysKeyId: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        keyId: z.string().meta({ examples: ['k123456CNTRL'] }),
        keyType: z
          .enum(['client', 'federated'])
          .meta({ description: 'The type of the key being updated.\n' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
            examples: ['dev access'],
          })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
            examples: [['all:read']],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
            examples: [['tag:example']],
          })
          .exactOptional(),
        issuer: z
          .url()
          .meta({
            description:
              'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
            examples: ['https://example.com'],
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({
            description:
              'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            examples: ['my-example-subject-*'],
          })
          .exactOptional(),
        audience: z
          .string()
          .meta({
            description:
              'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
            examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
          })
          .exactOptional(),
        customClaimRules: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            examples: [
              {
                exampleAdditionalClaim: 'valueToMatch',
                otherAdditionalClaim: 'valueWithWildcard*',
              },
            ],
          })
          .exactOptional(),
      }),
    )
    .output(KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetKeysKeyId: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        keyId: z.string().meta({ examples: ['k123456CNTRL'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetAcl: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        details: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAcl: t.procedure
    .input(
      z.object({ tailnet: z.string().meta({ examples: ['example.com'] }), body: z.object({}) }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAclPreview: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        type: z.enum(['user', 'ipport']).meta({ examples: ['user'] }),
        previewFor: z.string().meta({ examples: ['10.0.0.1:80'] }),
        body: z.object({}),
      }),
    )
    .output(
      z.object({
        matches: z.array(
          z.object({
            users: z
              .array(z.string())
              .meta({ description: 'Source entities affected by the rule.\n', examples: [['*']] }),
            ports: z
              .array(z.string())
              .meta({ description: 'Destinations that can be accessed.\n', examples: [['*.*']] }),
            lineNumber: z
              .int()
              .meta({ description: "The rule's location in the policy file.\n", examples: [19] }),
          }),
        ),
        type: z
          .string()
          .meta({
            description: 'Echoes the `type` provided in the request.\n',
            examples: ['user'],
          }),
        previewFor: z
          .string()
          .meta({
            description: 'Echoes the `previewFor` provided in the request.\n',
            examples: ['user1@example.com'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAclValidate: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        body: z.xor([
          z
            .array(
              z.object({
                src: z
                  .string()
                  .meta({
                    description:
                      "Specifies the user identity to test, which can be \na [user's email address](https://tailscale.com/docs/reference/syntax/policy-file#reference-users),\na [group](https://tailscale.com/docs/reference/syntax/policy-file#groups),\na [tag](https://tailscale.com/docs/features/tags),\nor a [host](https://tailscale.com/docs/reference/syntax/policy-file#hosts) that maps to an IP address.\nThe test case runs from the perspective of a device authenticated with the provided identity.\n",
                    examples: ['dave@example.com'],
                  }),
                srcPostureAttrs: z
                  .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
                  .meta({
                    description:
                      'Specifies the [device posture attributes](https://tailscale.com/docs/reference/syntax/policy-file#proto-1)\nas key-value pairs to use when evaluating posture conditions in access rules.\nYou only need to use this field if the access rules contain \n[device posture conditions](https://tailscale.com/docs/features/device-posture#device-posture-conditions).\n',
                    examples: [{ 'node:os': 'windows' }],
                  })
                  .exactOptional(),
                proto: z
                  .string()
                  .meta({
                    description:
                      'Specifies the IP protocol for `accept` and `deny` rules,\nsimilar to the `proto` field in [ACL rules](https://tailscale.com/docs/reference/syntax/policy-file#acls).\nWhen omitted, the test checks for either TCP or UDP access.\n',
                    examples: ['tcp'],
                  })
                  .exactOptional(),
                accept: z
                  .array(z.string())
                  .meta({
                    description:
                      'Specifies destinations to accept. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, an `accept` destination cannot be `tags:*`.\n',
                  })
                  .exactOptional(),
                deny: z
                  .array(z.string())
                  .meta({
                    description:
                      'Specifies destinations to deny. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, a `deny` destination cannot be `tags:*`.\n',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of ACL tests.\n' }),
          z.string().meta({ description: 'The JSON representation of the policy file.\n' }),
        ]),
      }),
    )
    .output(
      z.object({
        message: z
          .string()
          .meta({ examples: ['test(s) failed'] })
          .exactOptional(),
        data: z
          .array(z.object({}))
          .meta({
            examples: [
              [
                {
                  user: 'user1@example.com',
                  errors: ['address "2.2.2.2:22": want: Drop, got: Accept'],
                },
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetPostureIntegrations: t.procedure
    .input(z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }))
    .output(
      z.object({
        integrations: z
          .array(PostureIntegrationSchema)
          .meta({ description: 'List of PostureIntegrations.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetPostureIntegrations: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        provider: z
          .enum(['falcon', 'intune', 'jamfpro', 'kandji', 'kolide', 'sentinelone'])
          .meta({
            description:
              'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
            examples: ['falcon'],
          })
          .exactOptional(),
        cloudId: z
          .string()
          .meta({
            description:
              "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
            examples: ['us-1'],
          })
          .exactOptional(),
        clientId: z
          .string()
          .meta({
            description:
              "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
            examples: ['us-1'],
          })
          .exactOptional(),
        tenantId: z
          .string()
          .meta({
            description:
              'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
            examples: ['d1ae389b-5207-43a2-afca-2de6b03ac7e3'],
          })
          .exactOptional(),
        clientSecret: z
          .string()
          .meta({
            description:
              'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
            examples: ['as32598d#@%asdf'],
            writeOnly: true,
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'A unique identifier for the integration (generated by the system).',
            examples: ['pcBEPQVMpki7DEVEL'],
            readOnly: true,
          })
          .exactOptional(),
        configUpdated: z
          .string()
          .meta({
            description:
              'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
            examples: ['2024-06-18T13:43:43.239839Z'],
            readOnly: true,
          })
          .exactOptional(),
        status: z
          .object({
            lastSync: z
              .string()
              .meta({
                description:
                  'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
                examples: ['2024-06-18T08:44:33.872282-05:00'],
              })
              .exactOptional(),
            error: z
              .string()
              .meta({
                description:
                  'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
                examples: [
                  "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
                ],
              })
              .exactOptional(),
            providerHostCount: z
              .int()
              .meta({ description: 'The number of devices known to the provider.', examples: [98] })
              .exactOptional(),
            matchedCount: z
              .int()
              .meta({
                description: 'The number of Tailscale nodes that were matched with provider.',
                examples: [11],
              })
              .exactOptional(),
            possibleMatchedCount: z
              .int()
              .meta({
                description: 'The number of Tailscale nodes with identifiers for matching.',
                examples: [16],
              })
              .exactOptional(),
          })
          .meta({ description: 'Most recent status for this integration.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(PostureIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetUsers: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        type: z
          .enum(['member', 'shared', 'all'])
          .default('member')
          .meta({ examples: ['member'] })
          .exactOptional(),
        role: z
          .enum([
            'owner',
            'member',
            'admin',
            'it-admin',
            'network-admin',
            'billing-admin',
            'auditor',
            'all',
          ])
          .default('all')
          .meta({ examples: ['all'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ users: z.array(UserSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetContacts: t.procedure
    .input(z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }))
    .output(
      z.object({
        account: ContactSchema.exactOptional(),
        support: ContactSchema.exactOptional(),
        security: ContactSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetContactsContactType: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        contactType: z.enum(['account', 'support', 'security']).meta({ examples: ['account'] }),
        email: z
          .string()
          .meta({ description: "The contact's email address.", examples: ['newuser@example.com'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetContactsContactTypeResendVerificationEmail: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        contactType: z.enum(['account', 'support', 'security']).meta({ examples: ['account'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetWebhooks: t.procedure
    .input(z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }))
    .output(z.object({ webhooks: z.array(WebhookSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetWebhooks: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        endpointUrl: z
          .string()
          .meta({
            description: 'The endpoint that events are sent to from Tailscale via POST requests.\n',
            examples: ['https://example.com/endpoint'],
          }),
        providerType: ProviderTypeSchema.exactOptional(),
        subscriptions: SubscriptionsSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetSettings: t.procedure
    .input(z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }))
    .output(TailnetSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetSettings: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        aclsExternallyManagedOn: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Prevents users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.\n',
            examples: [false],
          })
          .exactOptional(),
        aclsExternalLink: z
          .url()
          .meta({
            description:
              'Link to the external tailnet policy definition or management solution for this tailnet.\n',
            examples: ['https://github.com/example/tailnet-policy'],
          })
          .exactOptional(),
        adminConsoleSessionTimeoutMinutes: z
          .int()
          .min(0)
          .max(43200)
          .meta({
            description:
              'The [admin console session timeout](/docs/account/admin-console-session-timeout) for members of this tailnet.\nSetting it to 0 disables the timeout.\n',
            examples: [180],
          })
          .exactOptional(),
        devicesApprovalOn: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether [device approval](/docs/features/access-control/device-management/device-approval) is enabled for the tailnet.\n',
            examples: [false],
          })
          .exactOptional(),
        devicesAutoUpdatesOn: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether [auto updates](/docs/features/client/update#auto-updates) are enabled for devices that belong to this tailnet.\n',
            examples: [false],
          })
          .exactOptional(),
        devicesKeyDurationDays: z
          .int()
          .min(1)
          .max(180)
          .meta({
            description:
              'The [key expiry](/docs/features/access-control/key-expiry) duration for devices on this tailnet.\n',
            examples: [180],
          })
          .exactOptional(),
        usersApprovalOn: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether [user approval](/docs/features/access-control/user-approval) is enabled for this tailnet.\n',
            examples: [true],
          })
          .exactOptional(),
        usersRoleAllowedToJoinExternalTailnets: z
          .enum(['none', 'admin', 'member'])
          .meta({
            description:
              'Which user roles are allowed to [join external tailnets](/docs/features/sharing/how-to/invite-any-user).\n',
            examples: ['admin'],
          })
          .exactOptional(),
        networkFlowLoggingOn: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether [network flog logs](/docs/features/logging/network-flow-logs) are enabled for the tailnet.\n',
            examples: [false],
          })
          .exactOptional(),
        regionalRoutingOn: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether [regional routing](/docs/features/route-selection#regional-routing) is enabled for the tailnet.\nA PATCH request should prefer setting `routeSelection`.\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
            examples: [false],
            readOnly: true,
          })
          .exactOptional(),
        routeSelection: z
          .enum([
            'active-passive-failover',
            'regional-routing',
            'regional-routing-failover',
            'magicroute',
          ])
          .meta({
            description:
              'The [route selection](/docs/features/route-selection) algorithm used by the tailnet:\n* `active-passive-failover` - Active-passive failover (formerly known as "Failover")\n* `regional-routing` - Regional routing\n* `regional-routing-failover` - Regional routing with in-region failover\n* `magicroute` - MagicRoute\n\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
            examples: ['active-passive-failover'],
          })
          .exactOptional(),
        postureIdentityCollectionOn: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.\n',
            examples: [false],
          })
          .exactOptional(),
        httpsEnabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.\n',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(TailnetSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServices: t.procedure
    .input(z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }))
    .output(z.object({ vipServices: z.array(VIPServiceInfoSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServicesServiceName: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        serviceName: z.string(),
      }),
    )
    .output(VIPServiceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetServicesServiceName: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        serviceName: z.string(),
        body: VIPServiceInfoPutSchema,
      }),
    )
    .output(VIPServiceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetServicesServiceName: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        serviceName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServicesServiceNameDevices: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        serviceName: z.string(),
      }),
    )
    .output(z.object({ hosts: z.array(ServiceHostInfoSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServicesServiceNameDeviceDeviceIdApproved: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        serviceName: z.string(),
        deviceId: z.string(),
      }),
    )
    .output(VIPServiceApprovalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetServicesServiceNameDeviceDeviceIdApproved: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        serviceName: z.string(),
        deviceId: z.string(),
        approved: z
          .boolean()
          .meta({
            description:
              'Indicates whether to approve or revoke approval for the Service on the device.\n',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(VIPServiceApprovalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetOauthApps: t.procedure
    .input(z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }))
    .output(z.object({ oauthApps: z.array(OAuthAppSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetOauthApps: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        name: NameSchema,
        description: DescriptionSchema.exactOptional(),
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        allowedNodeAttributes: AllowedNodeAttributesSchema.exactOptional(),
      }),
    )
    .output(OAuthAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetOauthAppsAppId: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        appId: z.string().meta({ examples: ['a123456CNTRL'] }),
      }),
    )
    .output(OAuthAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetOauthAppsAppId: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        appId: z.string().meta({ examples: ['a123456CNTRL'] }),
        name: NameSchema,
        description: DescriptionSchema.exactOptional(),
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        allowedNodeAttributes: AllowedNodeAttributesSchema.exactOptional(),
      }),
    )
    .output(OAuthAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetOauthAppsAppId: t.procedure
    .input(
      z.object({
        tailnet: z.string().meta({ examples: ['example.com'] }),
        appId: z.string().meta({ examples: ['a123456CNTRL'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
