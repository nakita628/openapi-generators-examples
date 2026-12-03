import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        fields: v.optional(
          v.pipe(v.picklist(['all', 'default']), v.metadata({ examples: ['all'] })),
        ),
        '<field>=<value> filters': v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ devices: v.array(DeviceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnet: t.procedure
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetDeviceAttributes: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        nodes: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.object({
                        value: v.pipe(
                          v.union([v.string(), v.number(), v.boolean()]),
                          v.description('Attribute value.\n'),
                        ),
                        expiry: v.optional(
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
                            ),
                          ),
                        ),
                      }),
                      v.null(),
                    ]),
                    v.description(
                      'Attribute configuration with value and optional expiry, or `null` to delete the attribute.\n',
                    ),
                  ),
                ),
                v.description(
                  'A mapping of attribute name → attribute configuration for this device.\n',
                ),
              ),
            ),
            v.description('A mapping of deviceId → posture attributes.\n'),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description(
              'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
            ),
          ),
        ),
      }),
    )
    .output(v.null())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetUserInvites: t.procedure
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(
      v.pipe(
        v.array(UserInviteSchema),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetUserInvites: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        body: v.array(
          v.object({
            role: v.pipe(
              v.optional(
                v.picklist([
                  'member',
                  'admin',
                  'it-admin',
                  'network-admin',
                  'billing-admin',
                  'auditor',
                ]),
                'member',
              ),
              v.description('Optionally specifies a user role to assign the invited user.\n'),
              v.metadata({ examples: ['admin'] }),
            ),
            email: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Optionally specifies the email to send the created invite.\nIf not set, the endpoint generates and returns an invite URL, but does not email it out.\n',
                ),
                v.metadata({ examples: ['user@example.com'] }),
              ),
            ),
          }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(UserInviteSchema),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingConfiguration: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        start: v.pipe(v.string(), v.metadata({ examples: ['2023-12-19T16:39:57-08:00'] })),
        end: v.pipe(v.string(), v.metadata({ examples: ['2023-12-22T02:15:23-08:00'] })),
        actor: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['uc4p8fRHvJ11DEVEL', '~bob']] })),
        ),
        target: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['mytarget1', 'sometarget2']] })),
        ),
        event: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.metadata({ examples: [['USER.CREATE', 'NODE.CREATE']] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            version: v.pipe(
              v.string(),
              v.description('Version of audit logs response.'),
              v.metadata({ examples: ['1.1'] }),
            ),
            tailnet: v.pipe(
              v.string(),
              v.description('The tailnet on which the logged configuration changes were made.'),
              v.metadata({ examples: ['example.com'] }),
            ),
            logs: v.pipe(
              v.array(ConfigurationAuditLogSchema),
              v.description('Matching log entries, ordered chronologically.'),
            ),
          }),
        ),
        v.description(
          "A structured response for all of a Tailnet's audit logs over a period of time.",
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingNetwork: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        start: v.pipe(v.string(), v.metadata({ examples: ['2023-12-19T16:39:57-08:00'] })),
        end: v.pipe(v.string(), v.metadata({ examples: ['2023-12-22T02:15:23-08:00'] })),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            logs: v.pipe(
              v.array(NetworkFlowLogSchema),
              v.description('Matching log entries, ordered chronologically.'),
            ),
          }),
        ),
        v.description(
          "A structured response for all of a Tailnet's network flow logs over a period of time.",
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingLogTypeStreamStatus: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        logType: LogTypeSchema,
      }),
    )
    .output(LogstreamEndpointPublishingStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetLoggingLogTypeStream: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        logType: LogTypeSchema,
      }),
    )
    .output(LogstreamEndpointConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetLoggingLogTypeStream: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        logType: LogTypeSchema,
        destinationType: v.optional(
          v.pipe(
            v.picklist([
              'splunk',
              'elastic',
              'panther',
              'cribl',
              'crowdstrike',
              'datadog',
              'axiom',
              's3',
            ]),
            v.description('The type of system to which logs are being streamed.'),
            v.metadata({ examples: ['elastic'] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL to which log streams are being posted. If the DestinationType is `s3`, the URL may be (and often is) empty to use the official Amazon S3 endpoint.',
            ),
            v.metadata({ examples: ['http://100.71.134.73:80/config-log-datastream'] }),
          ),
        ),
        user: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The username with which log streams to this endpoint are authenticated.',
            ),
            v.metadata({ examples: ['myusername'] }),
          ),
        ),
        uploadPeriodMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(1440)),
            v.description(
              'An optional number of minutes to wait in between uploading new logs. If the quantity of logs does not fit within a single upload, multiple uploads will be made.',
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        compressionFormat: v.optional(
          v.pipe(
            v.picklist(['zstd', 'gzip', 'none']),
            v.description(
              'The compression algorithm with which to compress logs. `none` disables compression. Defaults to `none`.',
            ),
            v.metadata({ examples: ['zstd'] }),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token/password with which log streams to this endpoint should be authenticated.',
            ),
            v.metadata({ examples: ['mytoken'], writeOnly: true }),
          ),
        ),
        s3Bucket: v.optional(
          v.pipe(
            v.string(),
            v.description('The S3 bucket name. Required if the destinationType is `s3`.'),
            v.metadata({ examples: ['mycompany-mybucket'] }),
          ),
        ),
        s3Region: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The region in which the S3 bucket is located. Required if the destinationType is `s3`.',
            ),
            v.metadata({ examples: ['us-east-1'] }),
          ),
        ),
        s3KeyPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional S3 key prefix to prepend to the auto-generated S3 key name.',
            ),
          ),
        ),
        s3AuthenticationType: v.optional(
          v.pipe(
            v.picklist(['accesskey', 'rolearn']),
            v.description(
              'What type of authentication to use for S3. Required if the destinationType is `s3`. Tailscale recommends using `rolearn`. See [Amazon documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html).',
            ),
          ),
        ),
        s3AccessKeyId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The S3 access key ID. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
            ),
          ),
        ),
        s3SecretAccessKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The S3 secret access key. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        s3RoleArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Role ARN that Tailscale should supply to AWS when authenticating using role-based authentication. Required if the destinationType is `s3` and `authenticationType` is `rolearn`.',
            ),
          ),
        ),
        s3ExternalId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The AWS external id that Tailscale supplies when authenticating using role-based authentication. Populated if the destinationType is `s3` and `authenticationType` is `rolearn`. This corresponds to the `externalId` field obtained from [tailnet/{tailnet}/aws-external-id](#tag/logging/POST/tailnet/{tailnet}/aws-external-id).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        gcsBucket: v.optional(
          v.pipe(
            v.string(),
            v.description('The GCS bucket name. Required if the destinationType is `gcs`.'),
          ),
        ),
        gcsKeyPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional GCS key prefix to append to the GCS bucket name.'),
          ),
        ),
        gcsScopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The GCS scopes needed to be able to write to the GCS bucket.'),
          ),
        ),
        gcsCredentials: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The JSON workload identity credentials from GCS needed for accessing the GCS account.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetLoggingLogTypeStream: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        logType: LogTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAwsExternalId: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        reusable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
            ),
          ),
        ),
      }),
    )
    .output(AwsExternalIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicy: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        id: v.string(),
        roleArn: v.optional(
          v.pipe(
            v.string(),
            v.description('ARN of the AWS IAM role to validate with this external ID.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsNameservers: t.procedure
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(
      v.partial(
        v.object({
          dns: v.pipe(
            v.array(v.string()),
            v.description('DNS nameservers.\n'),
            v.metadata({ examples: [['8.8.8.8', '1.2.3.4']] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsNameservers: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        dns: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('DNS nameservers.\n'),
            v.metadata({ examples: [['8.8.8.8', '1.2.3.4']] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          dns: v.pipe(
            v.array(v.string()),
            v.description('DNS nameservers.\n'),
            v.metadata({ examples: [['8.8.8.8', '1.2.3.4']] }),
          ),
          magicDNS: v.pipe(
            v.boolean(),
            v.description('Whether MagicDNS is active for this tailnet.\n'),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsPreferences: t.procedure
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(DnsPreferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsPreferences: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        magicDNS: v.pipe(
          v.boolean(),
          v.description('Whether MagicDNS is active for this tailnet.\n'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(DnsPreferencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsSearchpaths: t.procedure
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(DnsSearchPathsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsSearchpaths: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        searchPaths: v.pipe(
          v.array(v.string()),
          v.description('The search domains for the given tailnet.\n'),
          v.metadata({ examples: [['user1.example.com', 'user2.example.com']] }),
        ),
      }),
    )
    .output(DnsSearchPathsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsSplitDns: t.procedure
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(SplitDnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetDnsSplitDns: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        body: SplitDnsSchema,
      }),
    )
    .output(SplitDnsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetDnsSplitDns: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        body: SplitDnsSchema,
      }),
    )
    .output(SplitDnsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetDnsConfiguration: t.procedure
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(DnsConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetDnsConfiguration: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        nameservers: v.optional(
          v.pipe(
            v.array(DnsConfigurationResolverSchema),
            v.description(
              'Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.\n',
            ),
            v.metadata({
              examples: [
                [
                  { address: '8.8.8.8', useWithExitNode: true },
                  { address: '1.1.1.1', useWithExitNode: false },
                ],
              ],
            }),
          ),
        ),
        splitDNS: v.optional(
          v.pipe(
            v.record(v.string(), v.nullable(v.array(DnsConfigurationResolverSchema))),
            v.description(
              'Map of DNS name suffixes (domains) to lists of resolvers for Split DNS and advanced routing overlays.\n',
            ),
            v.metadata({
              examples: [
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
        ),
        searchPaths: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Search domain paths to apply.\n'),
            v.metadata({ examples: [['user1.example.com', 'user2.example.com']] }),
          ),
        ),
        preferences: v.optional(DnsConfigurationPreferencesSchema),
      }),
    )
    .output(DnsConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetKeys: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        all: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          keys: v.pipe(
            v.array(KeySchema),
            v.description('A list of the active keys.'),
            v.metadata({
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
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        keyType: v.optional(
          v.pipe(
            v.picklist(['auth', 'client', 'federated']),
            v.description('The type of key to create. Defaults to "auth" if omitted.\n'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
            ),
            v.metadata({ examples: ['dev access'] }),
          ),
        ),
        capabilities: v.optional(KeyCapabilitiesSchema),
        expirySeconds: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
            ),
            v.metadata({ examples: [86400] }),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
            ),
            v.metadata({ examples: [['all:read']] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
            ),
            v.metadata({ examples: [['tag:example']] }),
          ),
        ),
        issuer: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({ examples: ['my-example-subject-*'] }),
          ),
        ),
        audience: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({ examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'] }),
          ),
        ),
        customClaimRules: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({
              examples: [
                {
                  exampleAdditionalClaim: 'valueToMatch',
                  otherAdditionalClaim: 'valueWithWildcard*',
                },
              ],
            }),
          ),
        ),
      }),
    )
    .output(KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetKeysKeyId: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        keyId: v.pipe(v.string(), v.metadata({ examples: ['k123456CNTRL'] })),
      }),
    )
    .output(KeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetKeysKeyId: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        keyId: v.pipe(v.string(), v.metadata({ examples: ['k123456CNTRL'] })),
        keyType: v.optional(
          v.pipe(
            v.picklist(['client', 'federated']),
            v.description('The type of the key being updated.\n'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
            ),
            v.metadata({ examples: ['dev access'] }),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
            ),
            v.metadata({ examples: [['all:read']] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
            ),
            v.metadata({ examples: [['tag:example']] }),
          ),
        ),
        issuer: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({ examples: ['my-example-subject-*'] }),
          ),
        ),
        audience: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({ examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'] }),
          ),
        ),
        customClaimRules: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
            ),
            v.metadata({
              examples: [
                {
                  exampleAdditionalClaim: 'valueToMatch',
                  otherAdditionalClaim: 'valueWithWildcard*',
                },
              ],
            }),
          ),
        ),
      }),
    )
    .output(KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetKeysKeyId: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        keyId: v.pipe(v.string(), v.metadata({ examples: ['k123456CNTRL'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetAcl: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        details: v.optional(v.boolean()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAcl: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        body: v.object({}),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAclPreview: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        type: v.pipe(v.picklist(['user', 'ipport']), v.metadata({ examples: ['user'] })),
        previewFor: v.pipe(v.string(), v.metadata({ examples: ['10.0.0.1:80'] })),
        body: v.object({}),
      }),
    )
    .output(
      v.object({
        matches: v.array(
          v.object({
            users: v.pipe(
              v.array(v.string()),
              v.description('Source entities affected by the rule.\n'),
              v.metadata({ examples: [['*']] }),
            ),
            ports: v.pipe(
              v.array(v.string()),
              v.description('Destinations that can be accessed.\n'),
              v.metadata({ examples: [['*.*']] }),
            ),
            lineNumber: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("The rule's location in the policy file.\n"),
              v.metadata({ examples: [19] }),
            ),
          }),
        ),
        type: v.pipe(
          v.string(),
          v.description('Echoes the `type` provided in the request.\n'),
          v.metadata({ examples: ['user'] }),
        ),
        previewFor: v.pipe(
          v.string(),
          v.description('Echoes the `previewFor` provided in the request.\n'),
          v.metadata({ examples: ['user1@example.com'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetAclValidate: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        body: v.union([
          v.pipe(
            v.array(
              v.object({
                src: v.pipe(
                  v.string(),
                  v.description(
                    "Specifies the user identity to test, which can be \na [user's email address](https://tailscale.com/docs/reference/syntax/policy-file#reference-users),\na [group](https://tailscale.com/docs/reference/syntax/policy-file#groups),\na [tag](https://tailscale.com/docs/features/tags),\nor a [host](https://tailscale.com/docs/reference/syntax/policy-file#hosts) that maps to an IP address.\nThe test case runs from the perspective of a device authenticated with the provided identity.\n",
                  ),
                  v.metadata({ examples: ['dave@example.com'] }),
                ),
                srcPostureAttrs: v.optional(
                  v.pipe(
                    v.record(v.string(), v.union([v.string(), v.number(), v.boolean()])),
                    v.description(
                      'Specifies the [device posture attributes](https://tailscale.com/docs/reference/syntax/policy-file#proto-1)\nas key-value pairs to use when evaluating posture conditions in access rules.\nYou only need to use this field if the access rules contain \n[device posture conditions](https://tailscale.com/docs/features/device-posture#device-posture-conditions).\n',
                    ),
                    v.metadata({ examples: [{ 'node:os': 'windows' }] }),
                  ),
                ),
                proto: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Specifies the IP protocol for `accept` and `deny` rules,\nsimilar to the `proto` field in [ACL rules](https://tailscale.com/docs/reference/syntax/policy-file#acls).\nWhen omitted, the test checks for either TCP or UDP access.\n',
                    ),
                    v.metadata({ examples: ['tcp'] }),
                  ),
                ),
                accept: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Specifies destinations to accept. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, an `accept` destination cannot be `tags:*`.\n',
                    ),
                  ),
                ),
                deny: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Specifies destinations to deny. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, a `deny` destination cannot be `tags:*`.\n',
                    ),
                  ),
                ),
              }),
            ),
            v.description('Array of ACL tests.\n'),
          ),
          v.pipe(v.string(), v.description('The JSON representation of the policy file.\n')),
        ]),
      }),
    )
    .output(
      v.partial(
        v.object({
          message: v.pipe(v.string(), v.metadata({ examples: ['test(s) failed'] })),
          data: v.pipe(
            v.array(v.object({})),
            v.metadata({
              examples: [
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
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(
      v.partial(
        v.object({
          integrations: v.pipe(
            v.array(PostureIntegrationSchema),
            v.description('List of PostureIntegrations.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetPostureIntegrations: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        provider: v.optional(
          v.pipe(
            v.picklist(['falcon', 'intune', 'jamfpro', 'kandji', 'kolide', 'sentinelone']),
            v.description(
              'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
            ),
            v.metadata({ examples: ['falcon'] }),
          ),
        ),
        cloudId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
            ),
            v.metadata({ examples: ['us-1'] }),
          ),
        ),
        clientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
            ),
            v.metadata({ examples: ['us-1'] }),
          ),
        ),
        tenantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
            ),
            v.metadata({ examples: ['d1ae389b-5207-43a2-afca-2de6b03ac7e3'] }),
          ),
        ),
        clientSecret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
            ),
            v.metadata({ examples: ['as32598d#@%asdf'], writeOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique identifier for the integration (generated by the system).'),
            v.metadata({ examples: ['pcBEPQVMpki7DEVEL'], readOnly: true }),
          ),
        ),
        configUpdated: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
            ),
            v.metadata({ examples: ['2024-06-18T13:43:43.239839Z'], readOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                lastSync: v.pipe(
                  v.string(),
                  v.description(
                    'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
                  ),
                  v.metadata({ examples: ['2024-06-18T08:44:33.872282-05:00'] }),
                ),
                error: v.pipe(
                  v.string(),
                  v.description(
                    'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
                  ),
                  v.metadata({
                    examples: [
                      "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
                    ],
                  }),
                ),
                providerHostCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of devices known to the provider.'),
                  v.metadata({ examples: [98] }),
                ),
                matchedCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of Tailscale nodes that were matched with provider.'),
                  v.metadata({ examples: [11] }),
                ),
                possibleMatchedCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of Tailscale nodes with identifiers for matching.'),
                  v.metadata({ examples: [16] }),
                ),
              }),
            ),
            v.description('Most recent status for this integration.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(PostureIntegrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetUsers: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        type: v.pipe(
          v.optional(v.picklist(['member', 'shared', 'all']), 'member'),
          v.metadata({ examples: ['member'] }),
        ),
        role: v.pipe(
          v.optional(
            v.picklist([
              'owner',
              'member',
              'admin',
              'it-admin',
              'network-admin',
              'billing-admin',
              'auditor',
              'all',
            ]),
            'all',
          ),
          v.metadata({ examples: ['all'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ users: v.array(UserSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetContacts: t.procedure
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(
      v.partial(
        v.object({ account: ContactSchema, support: ContactSchema, security: ContactSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetContactsContactType: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        contactType: v.pipe(
          v.picklist(['account', 'support', 'security']),
          v.metadata({ examples: ['account'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description("The contact's email address."),
          v.metadata({ examples: ['newuser@example.com'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetContactsContactTypeResendVerificationEmail: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        contactType: v.pipe(
          v.picklist(['account', 'support', 'security']),
          v.metadata({ examples: ['account'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetWebhooks: t.procedure
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(v.partial(v.object({ webhooks: v.array(WebhookSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetWebhooks: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        endpointUrl: v.pipe(
          v.string(),
          v.description('The endpoint that events are sent to from Tailscale via POST requests.\n'),
          v.metadata({ examples: ['https://example.com/endpoint'] }),
        ),
        providerType: v.optional(ProviderTypeSchema),
        subscriptions: SubscriptionsSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetSettings: t.procedure
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(TailnetSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTailnetTailnetSettings: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        aclsExternallyManagedOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Prevents users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        aclsExternalLink: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Link to the external tailnet policy definition or management solution for this tailnet.\n',
            ),
            v.metadata({ examples: ['https://github.com/example/tailnet-policy'] }),
          ),
        ),
        adminConsoleSessionTimeoutMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(43200)),
            v.description(
              'The [admin console session timeout](/docs/account/admin-console-session-timeout) for members of this tailnet.\nSetting it to 0 disables the timeout.\n',
            ),
            v.metadata({ examples: [180] }),
          ),
        ),
        devicesApprovalOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether [device approval](/docs/features/access-control/device-management/device-approval) is enabled for the tailnet.\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        devicesAutoUpdatesOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether [auto updates](/docs/features/client/update#auto-updates) are enabled for devices that belong to this tailnet.\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        devicesKeyDurationDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(180)),
            v.description(
              'The [key expiry](/docs/features/access-control/key-expiry) duration for devices on this tailnet.\n',
            ),
            v.metadata({ examples: [180] }),
          ),
        ),
        usersApprovalOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether [user approval](/docs/features/access-control/user-approval) is enabled for this tailnet.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        usersRoleAllowedToJoinExternalTailnets: v.optional(
          v.pipe(
            v.picklist(['none', 'admin', 'member']),
            v.description(
              'Which user roles are allowed to [join external tailnets](/docs/features/sharing/how-to/invite-any-user).\n',
            ),
            v.metadata({ examples: ['admin'] }),
          ),
        ),
        networkFlowLoggingOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether [network flog logs](/docs/features/logging/network-flow-logs) are enabled for the tailnet.\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        regionalRoutingOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether [regional routing](/docs/features/route-selection#regional-routing) is enabled for the tailnet.\nA PATCH request should prefer setting `routeSelection`.\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
            ),
            v.metadata({ examples: [false], readOnly: true }),
          ),
        ),
        routeSelection: v.optional(
          v.pipe(
            v.picklist([
              'active-passive-failover',
              'regional-routing',
              'regional-routing-failover',
              'magicroute',
            ]),
            v.description(
              'The [route selection](/docs/features/route-selection) algorithm used by the tailnet:\n* `active-passive-failover` - Active-passive failover (formerly known as "Failover")\n* `regional-routing` - Regional routing\n* `regional-routing-failover` - Regional routing with in-region failover\n* `magicroute` - MagicRoute\n\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
            ),
            v.metadata({ examples: ['active-passive-failover'] }),
          ),
        ),
        postureIdentityCollectionOn: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        httpsEnabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.\n',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(TailnetSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServices: t.procedure
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(v.partial(v.object({ vipServices: v.array(VIPServiceInfoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServicesServiceName: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        serviceName: v.string(),
      }),
    )
    .output(VIPServiceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetServicesServiceName: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        serviceName: v.string(),
        body: VIPServiceInfoPutSchema,
      }),
    )
    .output(VIPServiceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetServicesServiceName: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        serviceName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServicesServiceNameDevices: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        serviceName: v.string(),
      }),
    )
    .output(v.partial(v.object({ hosts: v.array(ServiceHostInfoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetServicesServiceNameDeviceDeviceIdApproved: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        serviceName: v.string(),
        deviceId: v.string(),
      }),
    )
    .output(VIPServiceApprovalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetServicesServiceNameDeviceDeviceIdApproved: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        serviceName: v.string(),
        deviceId: v.string(),
        approved: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether to approve or revoke approval for the Service on the device.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(VIPServiceApprovalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetOauthApps: t.procedure
    .input(v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }))
    .output(v.partial(v.object({ oauthApps: v.array(OAuthAppSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTailnetTailnetOauthApps: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        name: NameSchema,
        description: v.optional(DescriptionSchema),
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        allowedNodeAttributes: v.optional(AllowedNodeAttributesSchema),
      }),
    )
    .output(OAuthAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTailnetTailnetOauthAppsAppId: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        appId: v.pipe(v.string(), v.metadata({ examples: ['a123456CNTRL'] })),
      }),
    )
    .output(OAuthAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTailnetTailnetOauthAppsAppId: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        appId: v.pipe(v.string(), v.metadata({ examples: ['a123456CNTRL'] })),
        name: NameSchema,
        description: v.optional(DescriptionSchema),
        redirectURIs: RedirectURIsSchema,
        scopes: ScopesSchema,
        allowedNodeAttributes: v.optional(AllowedNodeAttributesSchema),
      }),
    )
    .output(OAuthAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTailnetTailnetOauthAppsAppId: t.procedure
    .input(
      v.object({
        tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
        appId: v.pipe(v.string(), v.metadata({ examples: ['a123456CNTRL'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
